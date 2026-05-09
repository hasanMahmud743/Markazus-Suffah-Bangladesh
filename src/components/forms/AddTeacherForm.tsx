import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AddTeacherFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddTeacherForm = ({ open, onOpenChange }: AddTeacherFormProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Teacher</DialogTitle>
          <DialogDescription>
            Add a new instructor to the academy.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="t-name" className="text-right">Name</Label>
            <Input id="t-name" placeholder="Dr. Ahmed Al-Mahmoud" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="t-email" className="text-right">Email</Label>
            <Input id="t-email" type="email" placeholder="dr.ahmed@academy.com" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subject" className="text-right">Subject</Label>
            <Input id="subject" placeholder="Islamic Jurisprudence" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="exp" className="text-right">Experience</Label>
            <Input id="exp" placeholder="10 years" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={() => onOpenChange(false)}>Save Teacher</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddTeacherForm;
