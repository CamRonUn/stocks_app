import React from 'react';
import Link from "next/link";
import Image from "next/image";
import NavItems from "@/components/header/NavItems";
import {UserDropDown} from "@/components/header/UserDropDown"

const Header = () => {
    return (
        <header className="sticky top-0 header">
            <div className="container header-wrapper">
                <Link href="/public">
                    <Image src="/assets/icons/logo.svg" alt="stocks logo" width={140} height={32}
                            className="h-8 w-auto cursor-pointer"/>
                </Link>
                <nav className="hidden sm:block">
                    <NavItems/>
                </nav>
                <UserDropDown/>
            </div>
        </header>
    );
};

export default Header;