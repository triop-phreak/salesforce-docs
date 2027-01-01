---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4a5bdc3376305b66ddeed382244e59ec26db70ee4685414b9c8102bbc1eb48
title: Create Partner and Customer Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_create_partner_and_customer_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_create_partner_and_customer_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c50805bfd33f3ce3a7af6bcb03fcf80e57387aaeb91cc2ed6e514ece2f81520d
description: Set up the accounts, contacts, and user records your partners and customers will use to log in to the Experience Cloud site.
products:
  - Revenue Cloud
release: "264"
---
# Create Partner and Customer Community Users

Set up the accounts, contacts, and user records your partners and customers will use to log in to the Experience Cloud site.

Before you begin, ensure the appropriate external user actions are added to your page layouts so you can manage external users without leaving Lightning Experience.

- Account page layout: Add Enable as Partner, Disable Partner Account, and Disable Customer Account.
- Contact page layout: Add Enable Partner User, Disable Partner User, Enable Customer User, Disable Customer User, and Enable Super User Access.

1. From the App Launcher, go to Accounts, click **New**, and create the account for your partner or customer.
2. Save your changes.
3. Go to Contacts, click **New**, and enter the contact's details. Select the account you just created in the Account Name field.
4. Save your changes.
5. On the contact record, enable the appropriate external user type.
    - For partners, select **Enable Partner User**.
    - For customers, select **Enable Customer User**.
6. Enter an email address and a unique username (in the form of an email address).
7. For User License, select **Partner Community** or **Customer Community Plus** (or their Login User equivalents).
8. For Profile, select the corresponding profile you cloned in [Clone and Configure External User Profiles](https://help.salesforce.com/s/articleView?id=ind.rev_exp_clone_and_configure_a_partner_community_user_profile.htm&language=en_US).
9. Select **Generate new password and notify user immediately**, so the user gets credentials when you activate the site.
10. Save your changes.
11. On the new user's record, go to Permission Set Assignments, click **Edit Assignments**, and add the corresponding Permission Set you created when you [created a custom permission set](https://help.salesforce.com/s/articleView?id=ind.rev_exp_create_the_custom_permission_set_for_revenue_cloud.htm&language=en_US).