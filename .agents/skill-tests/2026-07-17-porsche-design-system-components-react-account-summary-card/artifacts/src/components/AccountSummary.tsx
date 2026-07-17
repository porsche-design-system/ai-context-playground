import { PButton, PButtonPure, PDivider, PIcon, PTag } from '@porsche-design-system/components-react/ssr';

type AccountSummaryProps = {
  name: string;
  email: string;
  initials: string;
  status: string;
  balance: string;
  plan: string;
  memberSince: string;
};

export const AccountSummary = ({
  name,
  email,
  initials,
  status,
  balance,
  plan,
  memberSince,
}: AccountSummaryProps) => {
  return (
    <section
      aria-label="Account summary"
      className="flex flex-col gap-fluid-md rounded-lg bg-surface p-fluid-md shadow-md"
    >
      <header className="flex flex-col gap-fluid-sm xs:flex-row xs:items-center xs:justify-between">
        <div className="flex items-center gap-static-md">
          <span
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-frosted prose-heading-sm text-primary"
          >
            {initials}
          </span>
          <div className="flex flex-col gap-static-2xs">
            <h2 className="prose-heading-md text-primary">{name}</h2>
            <p className="prose-text-xs text-contrast-medium">{email}</p>
          </div>
        </div>
        <PTag variant="success" icon="check" className="self-start xs:self-center">
          {status}
        </PTag>
      </header>

      <PDivider color="contrast-low" />

      <dl className="grid grid-cols-1 gap-fluid-sm sm:grid-cols-3">
        <div className="flex flex-col gap-static-2xs">
          <dt className="prose-text-2xs text-contrast-medium">Balance</dt>
          <dd className="prose-heading-sm text-primary">{balance}</dd>
        </div>
        <div className="flex flex-col gap-static-2xs">
          <dt className="prose-text-2xs text-contrast-medium">Membership</dt>
          <dd className="prose-heading-sm text-primary">{plan}</dd>
        </div>
        <div className="flex flex-col gap-static-2xs">
          <dt className="prose-text-2xs text-contrast-medium">Member since</dt>
          <dd className="prose-heading-sm text-primary">{memberSince}</dd>
        </div>
      </dl>

      <PDivider color="contrast-low" />

      <footer className="flex flex-col gap-static-md sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-static-sm prose-text-xs text-contrast-medium">
          <PIcon name="lock" aria-hidden="true" />
          Two-factor authentication enabled
        </span>
        <div className="flex flex-col items-start gap-static-sm xs:flex-row xs:items-center">
          <PButton type="button" icon="edit" className="shrink-0">
            Manage account
          </PButton>
          <PButtonPure type="button" icon="arrow-right" className="shrink-0">
            View details
          </PButtonPure>
        </div>
      </footer>
    </section>
  );
};
