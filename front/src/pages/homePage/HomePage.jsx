import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Plus } from 'lucide-react';

import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from 'components/ui/dialog';
import king from 'assets/king.svg';
import kingOp from 'assets/king-op.svg';
import pawn from 'assets/pawn.svg';
import kanji from 'assets/shogi-kanji.svg';
import { FallingPetals, SakuraBranch } from 'components/sakura/Sakura';

const HomePage = ({socket}) => {
    const [sessions, setSessions] = useState([]);
    const navigate = useNavigate();

    const createSession = (choice) => {
        const time = 10;
        const duration = 1;
        socket.emit('create session', choice, time, duration);
    }

    useEffect(() => {
        const onSessionsState = (sessionList) => {
            setSessions(sessionList.map(session => session.split(':')[1]));
        }

        const onNewSession = (id) => {
            navigate('/' + id);
        }

        socket.on('sessions state', onSessionsState);
        socket.on('new session', onNewSession);
        socket.emit('get sessions');

        return () => {
            socket.off('sessions state', onSessionsState);
            socket.off('new session', onNewSession);
        }
    }, [socket, navigate]);

    return (
        <main className="mx-auto grid min-h-screen max-w-5xl content-center gap-10 px-4 py-10 sm:px-8 md:grid-cols-2 md:items-center md:gap-16">
            <SakuraBranch />
            <FallingPetals />
            <section>
                <img src={kanji} alt="" className="h-48 md:h-72" />
                <h1 className="mt-6 font-display text-5xl leading-none tracking-[-0.06em] md:text-6xl">Online Shogi</h1>
                <p className="mt-4 max-w-sm text-lg font-medium text-muted-foreground">
                    Japanese chess for two. Create a game, or join someone who is waiting.
                </p>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg" className="mt-8">
                            <Plus />
                            Create a game
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Who plays first?</DialogTitle>
                            <DialogDescription>The game starts when an opponent joins.</DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" className="h-auto flex-col py-5 text-base" onClick={() => createSession(1)}>
                                <img src={king} alt="" className="h-20 w-20" />
                                Play first
                            </Button>
                            <Button variant="outline" className="h-auto flex-col py-5 text-base" onClick={() => createSession(2)}>
                                <img src={kingOp} alt="" className="h-20 w-20" />
                                Play second
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </section>

            <Card>
                <CardHeader>
                    <CardTitle>Open games</CardTitle>
                    <CardDescription>Pick a game to join it.</CardDescription>
                </CardHeader>
                <CardContent className="px-3 pb-3">
                    {sessions.length === 0 ? (
                        <p className="px-3 pb-10 pt-6 text-muted-foreground">
                            No one is waiting right now. Create a game and it will appear here for other players.
                        </p>
                    ) : (
                        <ul className="max-h-[50vh] overflow-y-auto">
                            {sessions.map(id => (
                                <li key={id}>
                                    <Link
                                        to={'/user:' + id}
                                        className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                                    >
                                        <img src={pawn} alt="" className="h-10 w-10" />
                                        <span className="font-medium">Game {id}</span>
                                        <span className="ml-auto flex items-center gap-1 text-sm font-medium text-primary">
                                            Join
                                            <ChevronRight className="h-4 w-4" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </CardContent>
            </Card>
        </main>
    );
}

export default HomePage;
