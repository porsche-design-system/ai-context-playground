import {Form} from '@/components/Form';
import {AccountSummary} from '@/components/AccountSummary';

export default function Home() {
  return (
      <main className="grid-template py-fluid-md gap-y-fluid-lg">
          <div className="col-wide">
              <AccountSummary
                  name="Alexandra Weber"
                  email="alexandra.weber@example.com"
                  initials="AW"
                  status="Active"
                  balance="€ 12,480.00"
                  plan="Porsche Plus"
                  memberSince="March 2019"
              />
          </div>
          <Form />
      </main>
  );
}
