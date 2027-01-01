---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24398242d339ea17c5ec3426a62e29d70ac75321a1256fd281d424fc36cb7539
title: Advanced FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_advanced_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_advanced_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2a4cf201e3c1b341d065b2b624b808c4a39bc1380d8e0a1d48d50df62850a4b
description: Answers to your advanced questions about Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Advanced FAQs

Answers to your advanced questions about Marketing Cloud Connect for Marketing Cloud Engagement.

Can I Use Personalization with Marketing Cloud Connect?

Yes. Map attributes between Engagement and Salesforce CRM to use personalization.

Can I Map Custom Attributes Between Engagement and Sales or Service Cloud for Advanced Personalization?

Yes. Custom attributes that are based on the Lead, Contact, Account, or Person Accounts objects can be mapped. Mapping to custom objects isn’t currently available.

Can I Use Data Extensions with Marketing Cloud Connect?

Yes. Data extensions can be used when email sends are performed within Marketing Cloud Engagement. Data Extensions can be populated using synchronized data extensions or Automation Studio imports.

Can I Use Custom Links and Server-Side JavaScript Buttons in Page Layouts with Marketing Cloud Connect?

No. Replace custom links and Server-Side JavaScript buttons with Visualforce pages that provide secure and appropriate links and buttons.

Can Engagement Help with App Changes?

Engagement doesn’t help with app development or modification but does recommend using one of our development partners. Speak with your account representative for more information.

Why Do I Need to Install the Metadata API?

Salesforce uses the Metadata API remote site to automatically allowlist IP addresses and create time-based workflows through the configuration wizard. If we’re unable to add the remote site automatically, add it manually. If you perform IP allowlisting and workflow creation manually, you don’t need to install the Metadata API remote site.

How Do I Install the Metadata API Remote Site Manually?

Search for Remote Site Settings in the Sales or Service Cloud setup. Select **New Remote Site** and edit it with the following information:

- Remote Site Name: MetadataAPI
- Remote Site URL: https://MyDomainName.my.salesforce.com
- Description: Remote Site setting to make callouts.

Can Integrated Accounts Be Disconnected?

Yes. The ability to disconnect an Engagement account from the Sales or Service Cloud account is only available for Enterprise 2.0, Core, and Lock & Publish accounts with version 5.493 or greater of the package. The account must use connected app authentication. The Engagement admin can disconnect the accounts by editing the Salesforce Integration in the Marketing Cloud Email Studio admin. There’s a known issue with Google Chrome. If you cancel after clicking Disconnect Account and try disconnecting again, the process will fail.

What Happens After Disconnecting an Integrated Account?

After disconnecting, the Salesforce system user’s credentials are removed, resetting the connection at the account level. User mappings in the disconnected business unit and synchronized data extensions are removed. All disconnected business units, orgs, and users can be remapped and synchronized data extensions can be reconfigured in a new connection as needed.

Is Tracking Maintained After Disconnecting an Account?

Tracking subscriptions are canceled. Any tracking for previous sends isn’t pushed to the previous Sales or Service Cloud org. If a new connection is made, tracking for previous sends isn’t pushed to the new org. Tracking isn’t affected in Engagement.

How Do I Refresh an Integrated Sandbox Org?

Follow these steps to refresh an integrated sandbox org.

1. [Disconnect the integration.](https://help.salesforce.com/s/articleView?id=mktg.mc_co_disconnect_account.htm&release=264.0.0&type=5 "The ability to disconnect a Marketing Cloud Engagement account from a Sales or Service Cloud account is only available for Enterprise 2.0, Core, and Lock & Publish accounts. Install managed package version 5.493 or later. The account must use connected app authentication. The Engagement admin can disconnect the accounts by editing the Salesforce Integration in the Email Studio admin. Disconnecting takes from 5 minutes to several hours depending on the number of synchronized data extensions. The Sales or Service Cloud admin then uninstalls the package.")
    
    The ability to disconnect an Engagement account from the Sales or Service Cloud account is only available for Enterprise 2.0, Core, and Lock & Publish accounts with version 5.493+ of the package. The account must use connected app authentication.
2. [Refresh the sandbox.](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&language=en_US)
    
    Sandbox refreshes complete in hours, days, or even more than a week, depending upon the number of customizations, data size, number of objects, configuration choices, and server load. Also, sandbox refreshes are queued, so there could be a delay after your request.
3. [Reconnect the accounts.](https://help.salesforce.com/s/articleView?id=mktg.mc_co_connect_accounts.htm&release=264.0.0&type=5 "Connect your Marketing Cloud Engagement account to the corresponding Sales or Service Cloud org at the account level to continue Marketing Cloud Connect setup.")
    
    This process connects your Engagement account to the corresponding Sales or Service Cloud org.
4. [Complete Connected App authentication setup.](https://help.salesforce.com/s/articleView?id=mktg.mc_co_set_up_authentication.htm&release=264.0.0&type=5 "Set up connected app authentication for Marketing Cloud Connect for Marketing Cloud Engagement. This mechanism authenticates between Sales Cloud, Service Cloud, and Engagement without requiring you to store passwords in Engagement. It also prevents SOAP and REST API calls made by Marketing Cloud Connect from counting against your rolling 24-hour limit.")
    
    Complete these steps to finalize the connected app authentication setup, which manages all cross-cloud authentication from Engagement into the Sales and Service Clouds.
5. [Synchronize data sources.](https://help.salesforce.com/s/articleView?id=mktg.mc_co_synchronized_data_sources.htm&release=264.0.0&type=5 "Use Synchronized Data Sources with Marketing Cloud Connect for Marketing Cloud Engagement to access data from Sales and Service Clouds in Engagement for use in your marketing activities. As changes occur in the Sales or Service Cloud, Engagement receives those updates.")
    
    If you use Synchronized Data Sources, all synched objects and data are deleted after disconnecting the integration and must be recreated.

Can I Restrict My Connectivity to a Specific Stack or Set of IPs in Engagement with Marketing Cloud Connect?

For connectivity from Sales or Service Cloud to Engagement through Marketing Cloud Connect, use the Advanced Setting for Tenant-Specific Endpoints. This setting ensures stack-specific connectivity. When using Connected App for connectivity from Engagement to Sales or Service Cloud, apply the IP allowlist ranges to the Connected App user’s profile. The ranges are enforced at the time of initial connectivity. Marketing Cloud Connect currently doesn’t maintain application-level or profile-level allowlist support.

Does Marketing Cloud Connect Support Single Sign-on?

Single sign-on is supported for customers that salesforce-sites.com, site.com, and vf.force.com domains for their single sign-on. Custom domains aren’t supported for single sign-on through Marketing Cloud Connect.