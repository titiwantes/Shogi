import {React, useEffect, useState} from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import ShogiBoard from '../../components/shogiboard/ShogiBoard';
import { FallingPetals, SakuraBranch } from 'components/sakura/Sakura';
import { Card, CardDescription, CardHeader, CardTitle } from 'components/ui/card';

const GameRoom = ({socket}) => {
    const params = useParams();
    let [status, setStatus] = useState('...');
    const userId = params.userId.length > 5 ? params.userId.split(':')[1] :  params.userId
    const [player, setPlayer] = useState(params.userId.length > 5 ? 2 : 1);
    const [start, setStart] = useState(0);
    const [order, setOrder] = useState(null);
    
    
    useEffect(() => {
        const onJoinSession = (res) => {
            setStatus(res)
        }

        const onGameStart = (res) => {
            if (player == 1) {
                setOrder(res)
            } else {setOrder(res == 1 ? 2 : 1);}
            setStart(1)
        }

        socket.on('join session', onJoinSession);
        socket.on('game start', onGameStart);
        socket.emit('join session', userId);

        return () => {
            socket.off('join session', onJoinSession);
            socket.off('game start', onGameStart);
        }
    }, []);

    return (
        <main className='flex min-h-screen items-center justify-center'>
            <SakuraBranch className={order && 'in-game'} />
            {start == 0 && <FallingPetals />}
            {order && <ShogiBoard socket={socket} player={order} userId={userId} />}
            {start == 0 && <Card className="mx-4 w-full max-w-sm" role="status">
                    <CardHeader className="items-center p-10 text-center">
                        <LoaderCircle className="mb-4 h-8 w-8 animate-spin text-primary" />
                        <CardTitle>Waiting for an opponent</CardTitle>
                        <CardDescription className="text-base">Game {userId} is listed on the home page.</CardDescription>
                    </CardHeader>
                </Card>}
        </main>
    );
}

export default GameRoom;
