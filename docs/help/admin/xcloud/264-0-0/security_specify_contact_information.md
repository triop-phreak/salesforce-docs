---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 737f876c71504486c8ad7937d17d12b680a2530c6136f2698183cbdf586bf3e1
title: Specify Your Security Contact Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_specify_contact_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_specify_contact_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4532debe50e16c48e15fbf230b5e19dbecc3ac98de9cf22637a9f64b525625f
description: Provide security contact information for timely updates and communications related to critical security issues.
products:
  - Security
release: "264"
---
# Specify Your Security Contact Information

Provide security contact information for timely updates and communications related to critical security issues.

## Where to Specify Your Security Contact

How you update security contacts depends on your Salesforce product area and service tier.

- For Core clouds (Sales Cloud, Service Cloud, and Industry Cloud), Salesforce admins on any Success Plan can update contacts directly in Setup on the Org Responsibilities page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note For incident notifications, Salesforce first checks the Org Responsibilities page in Setup. If no in-org contact is available, Salesforce falls back to the Security Contact listed in the Help and Training portal, and finally to the org admin.
    
    The security contact receives automated detection and containment alerts for issues such as VPN or anonymizer detection, OAuth revocation, extended login anomalies, and unauthenticated guest user misconfigurations. If the alert contact field is empty, Salesforce sends these alerts to the admin.
- For other Salesforce clouds and products, Primary Designated Contacts (PDCs) on Signature or Premier Success Plans manage security contacts in Salesforce Help. These contacts receive security incident notifications, including Cybersecurity Operations Center (CSOC), Customer Response Engagement Security Team (CREST), and Security Response Center Comms (SRC) Comms.
- For Tableau, security notifications are sent to the Security Point of Contact managed via the Tableau Customer Portal. This field is separate from the Security Contact Information page in the Help and Training portal.

## Update a Security Contact for a Core Org

For Core clouds, including Sales Cloud, Service Cloud, and Industry Clouds, set the required security contact information on the Org Responsibilities page in each production org. The information only applies to the org where you enter this information.

In production orgs, Salesforce periodically prompts admins to add, verify, or review the security contact information. If your company has multiple production orgs, repeat these steps in each org.

1. Log in to your production org.
2. From Setup, in the Quick Find box, enter Org Responsibilities, and then select **Org Responsibilities**.
    
    Org administrators who have the Customize Application permissions can see and manage org responsibilities. To learn more about Org Responsibilities, see [Manage Org Responsibilities](https://help.salesforce.com/s/articleView?id=xcloud.org_responsibilities.htm&language=en_US).
3. In the Security Contacts section, click **Add Security Contact**.
4. In the Security Contact Information section, enter the required information.
    1. For Name, enter the full name of the person responsible for security decisions.
    2. For Email, enter a valid business email address for the security contact. You can enter an individual email address or a distribution list. Don’t use a contractor’s company email address.
        
        Don’t use a personal email address. For a government account, use an email address on the .gov domain or another email domain that identifies the government agency.
    3. For Phone, enter a direct phone number where Salesforce can reach the named security contact for urgent communications. Don’t enter a general support line.
5. Click **Save**.

## Set an Account-Level Security Contact for Non-Core Products

For supported non-Core products, a Primary Designated Contact (PDCs) on a Signature or Premier Success Plan can add, edit, or delete account-level security contacts in Salesforce Help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note This setting doesn’t replace the org-level security contact required in Setup for Core clouds.

1. Log in to **Salesforce Help**.
2. Click your avatar and then select **Support Settings**.
3. Select **Your Org Information**.
4. In the Customer Security Contacts section, add, edit, or delete security contacts as needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Only Primary Designated Contacts can manage security contacts in Salesforce Help. Keep your contact information up to date.

## Assign a Tableau Security Point of Contact

To designate a user as a Secure Point of Contact or Technical Point of Contact, modify the user’s permissions in the Tableau Customer Portal.

1. Log in to the [Tableau Customer Portal](http://customer.tableausoftware.com/).
2. On the Account Details page, edit the user whose permissions you want to update.
3. Under Additional Permissions, select **Security Point of Contact** or **Technical Point of Contact**.
4. Save your changes.
    
    For more information, see [Manage Users in the Tableau Customer Portal](https://help.salesforce.com/s/articleView?id=001457998&type=1&language=en_US).

#### See Also

- [Best Practices for Security Contacts](https://help.salesforce.com/s/articleView?id=xcloud.security_best_practices_for_contacts.htm&release=264.0.0&type=5 "Follow these best practices to help ensure that critical Salesforce security communications reach the correct people without delay.")