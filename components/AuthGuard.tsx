"use client";

import {

    onAuthStateChanged

}

    from "firebase/auth";

import {

    useRouter

}

    from "next/navigation";

import {

    useEffect,
    useState

}

    from "react";

import {

    auth

}

    from "@/lib/firebase";

export default function AuthGuard({

    children

}: {

    children: React.ReactNode

}) {

    const router = useRouter();

    const [loading, setLoading] =

        useState(true);

    useEffect(() => {

        const unsub =

            onAuthStateChanged(

                auth,

                (user) => {
                    if (!user) {

                        router.push("/login");

                    }

                    setLoading(false);

                }

            );

        return () => unsub();

    }, []);

    if (loading) {

        return <div>

            Loading...

        </div>

    }

    return children;

}