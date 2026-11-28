
'use client';

import {Bars, Bell, Envelope, Gear, House, Magnifier, Person} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStudentData } from "@/context/StudentDataContext";

export function Navigation() {
  const params = useParams();
  const { studentData } = useStudentData();
  const routeId = params?.id;
  const studentId = studentData?._id ?? studentData?.id ?? routeId;
  const navItems = [
    {icon: House, label: "Home",href:"/"},
    {icon: Magnifier, label: "Search",href:"/search"},
    {icon: Bell, label: "Login",href:"/login"},
    ...(studentId ? [{icon: Person, label: "My Data", href: `/mydata/${encodeURIComponent(studentId)}`}] : []),
  ];

  return (
    <Drawer>
      <Button variant="secondary">
        <Bars />
        Menu
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                    type="button"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}