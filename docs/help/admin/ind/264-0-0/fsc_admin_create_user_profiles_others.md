---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c90a75394825bb73d625a1ae1f42cdf63d91b5003064c64f1d2b452dd0e41d79
title: Create User Profiles for Other User Personas in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_user_profiles_others.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_user_profiles_others.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb29081c6e6920a4e9dc1f304fe949f9519ce1c10ab6f91a13b226cb99c4027
description: Create profiles to define the permissions and field-level security settings for other users in your organization.
products:
  - Financial Services
release: "264"
---
# Create User Profiles for Other User Personas in Financial Services Cloud

Create profiles to define the permissions and field-level security settings for other users in your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Start by cloning the Standard User profile.

1. From Setup, enter Profiles in Quick Find, then select **Profiles**.
2. Clone the Standard User profile.
3. Give the profile a name to identify the type of user, such as Teller or Client Associate.
4. Save your changes.
5. Click **Edit** to update the permissions and field-level security as needed.
6. Save your changes.
    
    You can now create new users based on this profile.