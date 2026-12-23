import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard, login } from '@/routes';

type Student = {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    program: string;
    gender: string;
    yr_level: number | string;
    birthdate: string;
    age: number;
};

type Props = {
    students: Student[];
    studentCount: number;
};

export default function Welcome({ students, studentCount }: Props) {
    return (
        <>
            <Head title="Student Directory" />

            <main className="min-h-screen bg-[#f7f8fc] text-slate-950">
                <header className="border-b border-slate-200 bg-white">
                    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="grid size-10 place-items-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                                SEY
                            </div>
                            <div>
                                <p className="font-semibold">Student Directory</p>
                                <p className="text-xs text-slate-500">SEY Project</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Link
                                href={login()}
                                className="text-sm font-medium text-slate-600 hover:text-slate-950"
                            >
                                Log in
                            </Link>
                            <Button asChild>
                                <Link href={dashboard()}>Dashboard</Link>
                            </Button>
                        </div>
                    </div>
                </header>

                <section className="mx-auto max-w-6xl px-6 py-12">
                    <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                                Student records
                            </p>
                            <h1 className="text-4xl font-bold tracking-tight">
                                Welcome to the directory
                            </h1>
                            <p className="mt-3 max-w-xl text-slate-600">
                                Browse student profiles, programs, and year levels
                                in one place.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
                            <p className="text-sm text-blue-700">Registered students</p>
                            <p className="text-3xl font-bold text-blue-950">{studentCount}</p>
                        </div>
                    </div>

                    {students.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2">
                            {students.map((student) => (
                                <Card key={student.id} className="overflow-hidden">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <CardTitle className="text-lg">
                                                    {student.first_name} {student.last_name}
                                                </CardTitle>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    {student.email}
                                                </p>
                                            </div>
                                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                                                Age {student.age}
                                            </span>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="grid grid-cols-2 gap-3 text-sm">
                                        <div className="rounded-lg bg-slate-50 p-3">
                                            <p className="text-slate-500">Program</p>
                                            <p className="mt-1 font-semibold">{student.program}</p>
                                        </div>
                                        <div className="rounded-lg bg-slate-50 p-3">
                                            <p className="text-slate-500">Year level</p>
                                            <p className="mt-1 font-semibold">{student.yr_level}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <Card className="border-dashed">
                            <CardContent className="py-12 text-center">
                                <p className="font-semibold">No student records yet</p>
                                <p className="mt-2 text-sm text-slate-500">
                                    Student profiles will appear here when records are added.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </section>
            </main>
        </>
    );
}

