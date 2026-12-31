import React from 'react';

import branch from 'assets/sakura-branch.svg';
import petal from 'assets/sakura-petal.svg';
import { cn } from 'lib/utils';
import './Sakura.css';

const PETALS = Array.from({length: 16}, (_, i) => ({
    left: (i * 37 + 5) % 100,
    size: 16 + (i * 5) % 9,
    duration: 13 + (i * 7) % 11,
    delay: -((i * 11) % 23),
    drift: ((i * 29) % 160) - 110,
}));

export function SakuraBranch({className}) {
    return <img src={branch} alt="" draggable="false" className={cn('sakura-branch', className)} />;
}

export function FallingPetals() {
    return (
        <div className="falling-petals" aria-hidden="true">
            {PETALS.map((p, i) => (
                <img
                    key={i}
                    src={petal}
                    alt=""
                    style={{
                        left: `${p.left}%`,
                        width: p.size,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                        '--drift': `${p.drift}px`,
                    }}
                />
            ))}
        </div>
    );
}
