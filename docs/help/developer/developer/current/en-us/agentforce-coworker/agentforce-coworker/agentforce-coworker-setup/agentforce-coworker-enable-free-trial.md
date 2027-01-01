---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcd0f4bf5f321e32f924237134852bb60d11ecb4a03a10d72711be4fd2e7aa84
title: Turn On the Agentforce Coworker Free Trial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-enable-free-trial.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-enable-free-trial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d9ab430174e0dd36c903ba16beb1a3ef09f17b6737c162f9de0d3df4dd43bf2
products:
  - Agentforce
---
# Turn On the Agentforce Coworker Free Trial

Turn on the 30-day free trial to give users in your org access to Agentforce Coworker. There is no limit on how many users you can include. Assign access to as many users as you want from the Agentforce Coworker setup page. Salesforce sends an email with relevant details when you start the trial, Setup shows a countdown timer for the full 30 days, and you get an in-app reminder before the trial ends. The trial is available to any eligible org that hasn't already turned on Agentforce Coworker, including orgs that already have seat-based licenses.

| REQUIRED EDITIONS, PROFILE, AND PERMISSIONS |                                                                        |
| :------------------------------------------ | :--------------------------------------------------------------------- |
| Available in:                               | Enterprise, Unlimited, Agentforce 1, Core, Advanced, and Max Editions  |
| For overall access to the free trial:       | Foundations Flex AND Agentforce Coworker hasn't already been turned on |
| To enable the free trial:                   | System Admin profile                                                   |

## About the Trial

Free trials are subject to Salesforce's fair use policy. Salesforce reserves the right to limit usage that exceeds reasonable use. Here's an overview of what features are included for free and which aren't during your 30-day trial:

- **Included** - Queries throughout Salesforce CRM
- **Included** - Queries to connected Slack and Google Workspace
- **Included** - Queries to previously ingested and indexed Data 360 data
- **Included** - Tasks that Agentforce Coworker completes without delegating to your Agentforce agents
- **_Not_ included** - Ingesting and indexing data through Data 360
- **_Not_ included** - When agents take actions on tasks that Agentforce Coworker delegates to them

When your 30 days are over, your team keeps access. No further admin approval is required. Usage then consumes credits unless those users have seat-based licenses. To learn about seat-based and usage-based licenses, see [Billing Considerations for Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-billing-considerations.html).

## Start the Trial

### Step 1: Turn on the Trial

1. Make sure you have the required edition, profile, and permission set, and that your org hasn't already turned on Agentforce Coworker.
2. From Setup, access the free trial page in either of these ways:
   - **Option 1:** Click **Get started for free** in the banner or pop-up window (shown in the image).
   - **Option 2:** In the Quick Find box, enter `Agentforce Coworker`. Select **Trial**. Click **Get started for free**.

   ![Image shows the Agentforce Coworker banner with the Get started for free button](https://developer.salesforce.com/docs/media/agentforce-coworker-images/af-coworker-trial-banner-2026-12-11.png)

3. Review the trial terms, and then click **Start 30-day trial**.

   ![Image shows the Start your 30-day Agentforce Coworker trial window with the trial terms and the Start 30-day trial button](https://developer.salesforce.com/docs/media/agentforce-coworker-images/af-coworker-trial-terms-modal-2026-12-11.png)

4. The automated setup begins. The process takes a few minutes.
   - Until setup finishes, the trial page shows "0 days used, 30 days left."
   - The 30-day countdown starts only after Agentforce Coworker turns on.
5. When your trial countdown starts, move on to giving yourself and users access to the trial. To skip the trial before it starts, [turn on Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html) as usual. Skipping the trial is irreversible. Your org is billed based on its licenses from the start, and you can't return to the trial later.

   ![Image shows the Trial Status section of the trial page with 30 days left and 0 days used](https://developer.salesforce.com/docs/media/agentforce-coworker-images/af-coworker-trial-status-page-2026-12-10.png)

### Step 2: Give Users Access

Follow the instructions in [Add or Remove User Access in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-manage-user-access.html).

### Step 3: Add Data Sources (Optional)

Salesforce data is searchable as soon as you turn on Agentforce Coworker. Skip this step if you don't want to connect additional sources.

1. [Make Slack Searchable in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-new-data-sources.html)
2. [Make Google Workspace Apps Searchable in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-google-make-searchable-fed-search.html)
3. [Make Data 360 Objects Searchable in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-existing-data-sources.html)

## Troubleshoot Trial Setup

If Agentforce Coworker fails to turn on, the trial page displays an error, and the trial doesn't start. The page continues to show "0 days used, 30 days left." The trial page doesn't have a **Try Again** button. Retry only from the Agentforce Coworker setup page.

1. Resolve the issue that caused the error.
   - If you need help, contact Salesforce Support.
2. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-open-setup-page.md).
3. Click **Try Again**.

## Test Out Starter Prompts

For ideas on how Agentforce Coworker can help you, check out the starter prompts and use cases in the following resources:

- [25 Practical Jobs Organizations are Giving Agentforce Coworker to Complete Right Now](https://www.salesforce.com/blog/agentforce-coworker-practical-jobs/)
- [Agentforce Coworker Benefits and Use Cases](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-benefits-and-use-cases.html)

## Review Your Metrics

To see your adoption and usage metrics, check out [Agentforce Coworker Insights](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-insights-home.html).

## Turn Off Agentforce Coworker During the Trial

You can't turn off the trial or pause its countdown, and you can't end the trial early to start standard billing. However, you can turn off Agentforce Coworker while the trial is running. If you keep Agentforce Coworker turned off through day 30, your org doesn't convert to usage-based billing when the trial expires.

1. If you ingested data into Data 360, [delete any search indexes](https://help.salesforce.com/s/articleView?id=ai.search_disable_object_index.htm&type=5) that you created. This prevents your org from consuming data indexing credits after you turn off Agentforce Coworker.
2. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-open-setup-page.md).
3. Turn off the toggle.

If you turn Agentforce Coworker back on within the 30 days, free access resumes for the rest of the trial. Your access settings and data sources are restored, but you must re-create any search indexes that you deleted. If you turn Agentforce Coworker back on after the trial ends, it [consumes credits](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-billing-considerations.html) based on your org's licenses.
