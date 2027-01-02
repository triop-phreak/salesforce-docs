---
product: RPA Manager
---

# RPA Manager Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This topic is affected by the
[Anypoint Platform integration](../rpa-home/anypoint-migration-overview).

RPA Manager is the cloud-based control plane for the automations that is integrated into Anypoint
Platform.

RPA Manager enables you to do the following:

- Manage user access and permissions.

- Evaluate the viability and financial benefits of implementing an automation.

- Design and document RPA processes.

- Test and deploy automations.

- Manage and monitor deployed automations.

To access RPA Manager, navigate to
`[https://<tenant>.rpa.mulesoft.com](https://\<tenant\>.rpa.mulesoft.com)`, where `<tenant>`
represents your organization’s instance. If you are not sure about this value, contact your
organization’s administrator.

Ensure that access to this URL is possible from your organization.

RPA Builder, RPA Bot, and RPA Recorder use this URL to connect to your RPA Manager instance.

## Anypoint Platform Integration

MuleSoft RPA is integrating with Anypoint Platform to unify the login experience and provide support
for external identity providers (IdPs).

Refer to [Anypoint Platform Integration Overview](../rpa-home/anypoint-migration-overview) for an
overview of the changes and requirements.

If you are unsure whether your org is integrated, open the **Home** module in RPA Manager:

- If you are using an RPA account for login, there is a quick link to Composer:

  ![Screenshot of the Composer quick link panel in the Home module of RPA Manager](_images/rpa-manager-home-premigration.png)

- If you are using an Anypoint account for login, there is a quick link to Access Management:

  ![Screenshot of the Composer quick link panel in the Home module of RPA Manager](_images/rpa-manager-home-postmigration.png)

## See Also

- [Anypoint Platform Integration Overview](../rpa-home/anypoint-migration-overview)

- [Access Management](https://docs.mulesoft.com/access-management/)

- [What to Do if You Forgot Your Password](usermanagement-manage#iforgotmypassword)
