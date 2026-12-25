//Define Status as a union type of string literals representing different application statuses
type Status = 'wishlisted' | 'applied' | 'interviewing' | 'offered' | 'rejected';
type Source = 'linkedin' | 'indeed' | 'company-website' | 'referral' | 'other';
// Define the Application interface with properties for id, company, position, link, status, source, followUpDate and dateApplied
export interface Application {
  id: string;
    company: string;
    position: string;
    link: string;
    status: Status;
    source: Source;
    followUpDate?: Date; // Optional property for follow-up date
    dateApplied: Date;
}
