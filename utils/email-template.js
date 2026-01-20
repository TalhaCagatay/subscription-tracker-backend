export const generateEmailTemplate = ({
                                          userName,
                                          subscriptionName,
                                          renewalDate,
                                          planName,
                                          price,
                                          paymentMethod,
                                          accountSettingsLink,
                                          supportLink,
                                          daysLeft,
                                      }) => {
    const isLastDay = daysLeft === 1;

    return `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#f9fafb;">
    <div style="font-family:Segoe UI,Tahoma,Geneva,Verdana,sans-serif;padding:24px;color:#111827;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px;padding:24px;box-shadow:0 1px 3px rgba(0,0,0,0.1);">

        <h2 style="margin-top:0;">
          ${
        isLastDay
            ? "Your subscription expires tomorrow"
            : `${daysLeft} Days Left on Your Subscription`
    }
        </h2>

        <p>Hi ${userName},</p>

        <p>
          This is a reminder that your
          <strong>${subscriptionName}</strong> subscription will renew in
          <strong>${daysLeft} day${isLastDay ? "" : "s"}</strong>.
        </p>

        <p style="line-height:1.6;">
          <strong>Plan:</strong> ${planName}<br/>
          <strong>Price:</strong> ${price}<br/>
          <strong>Renewal Date:</strong> ${renewalDate}<br/>
          <strong>Payment Method:</strong> ${paymentMethod}
        </p>

        <p>
          To avoid any interruption, please review your subscription settings.
        </p>

        <a
          href="${accountSettingsLink}"
          style="
            display:inline-block;
            margin-top:16px;
            padding:12px 20px;
            background:#2563eb;
            color:#ffffff;
            text-decoration:none;
            border-radius:6px;
            font-weight:500;
          "
        >
          Manage Subscription
        </a>

        <p style="margin-top:24px;font-size:14px;color:#6b7280;">
          Need help?
          <a href="${supportLink}" style="color:#2563eb;">
            Contact support
          </a>
        </p>

        <p style="margin-top:24px;">
          Thanks,<br/>
          <strong>The Team</strong>
        </p>

      </div>
    </div>
  </body>
</html>
  `;
};

export const emailTemplates = [
    {
        label: "7 days before reminder",
        generateSubject: (data) =>
            `7 Days Left! ${data.subscriptionName} Subscription Renewal`,

        generateBody: (data) =>
            generateEmailTemplate({
                ...data,
                daysLeft: 7,
            }),
    },

    {
        label: "5 days before reminder",
        generateSubject: (data) =>
            `5 Days Left! ${data.subscriptionName} Subscription Renewal`,

        generateBody: (data) =>
            generateEmailTemplate({
                ...data,
                daysLeft: 5,
            }),
    },

    {
        label: "2 days before reminder",
        generateSubject: (data) =>
            `2 Days Left! ${data.subscriptionName} Subscription Renewal`,

        generateBody: (data) =>
            generateEmailTemplate({
                ...data,
                daysLeft: 2,
            }),
    },

    {
        label: "1 days before reminder",
        generateSubject: (data) =>
            `Last Day! ${data.subscriptionName} Subscription Renewal`,

        generateBody: (data) =>
            generateEmailTemplate({
                ...data,
                daysLeft: 1,
            }),
    },
];