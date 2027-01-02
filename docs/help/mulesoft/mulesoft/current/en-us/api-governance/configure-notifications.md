---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 030a3134445600b39eaf124fa8240c3cbdc8adaa52ed4845d76b6612f17ece94
title: Sending Conformance Notifications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-governance/configure-notifications.md
canonical_url: https://docs.mulesoft.com/api-governance/configure-notifications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8989b662e9b7ccefdfd68f582ccc914d52de19f1ec1737aa5ef195f32b0ef061
description: MuleSoft Documentation Site
products:
  - API Governance
latest: true
---
---
product: API Governance
---

# Sending Conformance Notifications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] We updated the terminology in the API Governance UI to reflect a broader range of asset
> types. Where Governance previously used "APIs," it now uses "Services." There are no changes to
> functionality. During this transition, you may see a mix of the new and previous terms in our
> documentation.

You can send notifications automatically by configuring them in the Governance console or by using
Anypoint CLI. You can also send conformance alerts to Slack or Microsoft Teams channels. See
[Send Conformance Alerts to Slack or Microsoft Teams](#send-slack-teams-alerts). To notify owners
manually, send an email from the Governance console.

Each email notification includes:

- The name of the API that is not conformant

- Which governance rulesets the API failed

- Links to open the API in Exchange and to view the code in Design Center

## Send Automated Conformance Notifications

Enable and configure the notifications to automatically send email when the latest version of an API
becomes non-conformant.

API Governance sends notifications about conformance only when:

- One or more active profiles targets the API.

- A valid contact email address is configured for the selected recipient.

- An API’s conformance status changes to fail because of a change in the API or applied rulesets.

- The first time a specific version of an API fails conformance to a specific ruleset.

Following are the changes that might result in notifications:

- Updating an active governance profile, including adding or removing rulesets

- Publishing a new version of an API

- Changing tags on an API

- Updating governance rulesets

- Activating a draft profile

### Enable and Configure Notifications in the Console

To enable and configure conformance notifications in the console:

1.  In the Governance console, while creating or updating an active profile, use the **Next** and
    **Previous** buttons to navigate to the **Notifications** page of the profile you want to enable
    notifications for.

2.  If it’s not already selected, select **Enabled** for **Nonconformance notification**.

3.  Select a recipient:

    - **API Publisher**: Email the API publisher by using the email address specified in the listed
      Anypoint Platform account

    - **API Contact**: Email the contact specified in the asset in Exchange

    - **Others**: Email to a comma-separated list of email addresses

### Enable and Configure Notifications Using the CLI

To enable and configure conformance notifications using the CLI, when creating or updating an active
profile using the `governance create profile` or `governance update profile` commands, use the
following options:

\--notify-publisher --notify-contact --notify-others a@a.a,b@b.com

You can disable notifications using the `governance update profile` command with the `--notify-off`
option.

Configure Slack and Microsoft Teams recipients in Agent Fabric. You can’t configure them by using
the CLI. See [Send Conformance Alerts to Slack or Microsoft Teams](#send-slack-teams-alerts).

See [Create a Governance Profile Using the API Governance CLI](https://docs.mulesoft.com/api-governance/create-profiles#create-profile-cli)
or [Update a Governance Profile Using the API Governance CLI](https://docs.mulesoft.com/api-governance/create-profiles#update-profile-cli).

## Send Conformance Alerts to Slack or Microsoft Teams

Along with email notifications, API Governance sends conformance alerts to a Slack or Microsoft
Teams channel that you choose in a governance profile. Each alert summarizes the conformance report
and links to the governance view.

API Governance sends alerts for the same changes that trigger email notifications. See
[Send Automated Conformance Notifications](#send-auto-notifs). Email notifications continue when you
add a Slack or Microsoft Teams recipient.

Each organization can connect one Slack workspace and one Microsoft Teams tenant. To send
conformance alerts to Slack or Microsoft Teams:

1.  An organization administrator connects Slack or Microsoft Teams once under **Notifications** >
    **Settings**.

2.  On the **Notifications** page of the profile, add a recipient.

3.  Select **Slack** or **Teams**.

4.  Select a channel.

## Send Notifications to API Owners Manually

To manually notify service owners for any reason, such as when a service is not conformant or you
made changes to the profile, you can send them an email notification directly.

To manually send a notification email to a service owner:

1.  In the Governance console:

    - To send a notification email to the service owner from a profile, select a governance profile.

    - To send a notification email about a specific service’s conformance, select the **Services**
      tab and view the actions on that service’s summary line.

2.  Click the **Notify Owner** icon.

3.  Select a recipient:

    - **API Publisher**: Email the API publisher by using the email address specified in the listed
      Anypoint Platform account

    - **API Contact**: Email the contact specified in the asset in Exchange

    - **Others**: Email to a comma-separated list of email addresses

4.  Review the email text and click **Notify Owner**.

## See Also

- [Applying Governance Rulesets to Specified APIs](https://docs.mulesoft.com/api-governance/create-profiles)
