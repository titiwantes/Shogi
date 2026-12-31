import React from 'react';

import { Badge } from 'components/ui/badge';
import { Card } from 'components/ui/card';
import { cn } from 'lib/utils';

export default function PlayerPlate({className, name, piece, first, active, status}) {
    return (
        <Card className={cn('flex items-center gap-3 px-3 py-2 transition-colors', active && 'border-turn', className)}>
            <img src={piece} alt="" draggable="false" className="h-11 w-11 lg:h-14 lg:w-14" />
            <div className="leading-tight">
                <p className="font-bold">{name}</p>
                <p className="text-sm text-muted-foreground">{first ? 'Plays first' : 'Plays second'}</p>
            </div>
            <div className="ml-auto" aria-live="polite">
                {active && <Badge variant="turn">{status}</Badge>}
            </div>
        </Card>
    );
}
