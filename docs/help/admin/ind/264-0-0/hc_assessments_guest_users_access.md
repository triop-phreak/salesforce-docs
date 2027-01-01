---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e14e966e1248077af0ebe3172593b228e834dbe2a03b901c6c34fc10394d4f2b
title: Give External Users Access to Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessments_guest_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessments_guest_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48908ff7faa4458fe2a3ec3609b30f93484dfbe85b8daadda2dbcf471fc856f0
description: To show external users on an Experience Cloud site the assessments assigned to them, create the necessary profile, permissions, and object access. When patients complete assessments at their convenience, healthcare practitioners can focus on providing care and minimize the time spent on gathering information.
products:
  - Health
release: "264"
---
# Give External Users Access to Assessments

To show external users on an Experience Cloud site the assessments assigned to them, create the necessary profile, permissions, and object access. When patients complete assessments at their convenience, healthcare practitioners can focus on providing care and minimize the time spent on gathering information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud Customer Community or Health Cloud Customer Community Plus license.</td></tr></tbody></table>

Patients who access Experience Cloud sites as authenticated users have a complete view of their assessments. They can easily start assessments on their To Do list and review the assessments they’ve completed. Filters help patients zero in on specific assessments based on name and date.

Guest users can view the contents of a single assessment envelope at a time. When you create an Experience Cloud site, Salesforce creates a profile, a user record, and sharing mechanisms that are available only to guest users. All guest visitors to a public site share the same guest user record (one per site) and have the same access level. For this reason, be careful and thoughtful about the data you want to share with guest users.

- **[Configure External User Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_configure_guest.htm&release=264.0.0&type=5)**  
    Turn on external user assessments, and then select the customized Send Assessment Email template flow to use to send assessment notifications to patients. Select the default expiration date for the assessment envelopes.
- **[Customize the Assessment Envelope Email Template Flow](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_envelope_email_template_flow.htm&release=264.0.0&type=5)**  
    The Send Assessment Envelope Email flow is provided as a standard flow template. You can clone the template and customize it to suit your business processes.
- **[Set Up Sharing Settings for Assessments on Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_create_sharing_rules_guest_users.htm&release=264.0.0&type=5)**  
    Create a sharing rule that gives guest users access to Omnistudio processes. Create a sharing set that gives authenticated users access to assessment objects.
- **[Create an Omnistudio Permission Set and Assign it to Assessment Guest Users](https://help.salesforce.com/s/articleView?id=ind.hc_assessment_permission_set_guest_users.htm&release=264.0.0&type=5)**  
    Guest users on an Experience Cloud site require access to Omnistudio to complete assigned assessments on the site. Create an Omnistudio custom permission set and assign it to the Experience Cloud guest user.
- **[Configure Assessment Access for Authenticated Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_permission_authenticated_users.htm&release=264.0.0&type=5)**  
    Create a profile and user record for external users who log in to an Experience Cloud site and access assessments. Then create and assign the permissions required to access assessments.