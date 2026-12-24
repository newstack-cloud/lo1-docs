import Link from 'fumadocs-core/link';
import SignupForm from './signup-form';

const plugins = [
    {
        name: 'AWS',
        body: 'Will emulate the AWS services your system uses, on your own machine.',
        status: 'In development',
    },
    {
        name: 'Postgres',
        body: 'Will run migrations and load seed data into your local databases.',
        status: 'In development',
    },
    {
        name: 'Your own',
        body: 'Teach lo1 about your framework or platform: the infrastructure it needs, its seed data and how its services run.',
        status: 'Available now',
        href: '/docs/plugins#writing-your-own',
    },
];

export default function Plugins() {
    return (
        <section id="plugins" className="scroll-mt-24 border-t px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base/7 font-semibold text-fd-primary">Plugins</h2>
                    <p className="mt-2 text-balance text-4xl font-semibold tracking-tight text-fd-foreground sm:text-5xl">
                        A small core that grows with your stack
                    </p>
                    <p className="mt-6 text-pretty text-lg/8 text-fd-muted-foreground">
                        lo1 works with whatever you build today, using the Compose files and scripts you
                        already have. Plugins take over the setup you would otherwise write and maintain
                        yourself.
                    </p>
                </div>

                <ul className="mx-auto mt-16 grid max-w-xl gap-4 text-left lg:max-w-none lg:grid-cols-3">
                    {plugins.map((plugin) => (
                        <li key={plugin.name} className="flex flex-col rounded-xl border bg-fd-card p-6">
                            <h3 className="text-xl font-semibold text-fd-foreground">{plugin.name}</h3>
                            <p className="mt-3 flex-1 text-sm/6 text-fd-muted-foreground">{plugin.body}</p>
                            <div className="mt-5 flex items-center justify-between gap-4">
                                <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                        plugin.href ? 'bg-fd-primary text-fd-primary-foreground' : 'bg-fd-muted text-fd-muted-foreground'
                                    }`}
                                >
                                    {plugin.status}
                                </span>
                                {plugin.href && (
                                    <Link href={plugin.href} className="text-sm/6 font-semibold text-fd-primary hover:underline">
                                        Write a plugin <span aria-hidden="true">&rarr;</span>
                                    </Link>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-dashed p-6 text-left">
                    <p className="text-sm/6 text-fd-muted-foreground">
                        <span className="font-semibold text-fd-foreground">The first plugins are on their way.</span>{' '}
                        Get an email when they ship.
                    </p>
                    <SignupForm
                        source="plugins"
                        label="Email address for lo1 plugin release announcements"
                        buttonText="Get notified"
                        className="mt-4"
                    />
                </div>
            </div>
        </section>
    );
}
