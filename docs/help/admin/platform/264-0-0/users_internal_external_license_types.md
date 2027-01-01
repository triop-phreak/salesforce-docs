---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ded2ff873876833c426443057a8f2605f0a8ad5b74b71e85c51fe8b30571d99c
title: When to Use an Internal or External License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_internal_external_license_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_internal_external_license_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 135ba4c194bf6bbb064be55973bfd23ac14626b85502af9015c85a0e6dd00d03
description: The Salesforce platform supports multiple use cases and stakeholders, such as employees, partners, brokers, and end customers. Salesforce has built purpose-driven applications and licenses to account for the differences in features, user experiences, sharing requirements, data security, and the needs of various roles. Learn about the various use cases and available licenses to make informed license purchasing decisions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# When to Use an Internal or External License

The Salesforce platform supports multiple use cases and stakeholders, such as employees, partners, brokers, and end customers. Salesforce has built purpose-driven applications and licenses to account for the differences in features, user experiences, sharing requirements, data security, and the needs of various roles. Learn about the various use cases and available licenses to make informed license purchasing decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition requirements vary for each user license type.</td></tr></tbody></table>

See the different Salesforce user types in action in the video, [Internal, External, and Guest Users in Salesforce](https://www.youtube.com/watch?v=SdPj1AMiykY).

## What Is an Internal User and Internal License?

An internal user logs in to Salesforce via login.salesforce.com or a company-specific My Domain login URL, like acme.my.salesforce.com, using an internal license. Internal users primarily access the Salesforce platform using Lightning Experience or Salesforce Classic. Internal users can also access Experience Cloud sites.

## What Is an External User and External License?

Salesforce customers who want to create an experience connected to their CRM data for their end customers, prospects, partners, brokers, dealers, and other external stakeholders use external licenses to provide access. Some typical use cases are partner portals, self-service forums and help centers, customer portals, and broker and dealer portals. A user with an external license can access only the Experience Cloud sites that the user is a member of. An external user can’t access the internal Lightning Experience or Salesforce Classic.

For example, Acme Insurance is a Salesforce customer. Acme employees have internal licenses and log in to Salesforce. Acme created a broker portal for its partners with the URL partners.acme.com. When Acme brokers log in to partners.acme.com with an external license, they’re not aware that they’re using Salesforce. Instead, the Acme portal is a secure space just for Acme brokers, not for Acme employees.

## When Do Salesforce Customers Use Internal Licenses?

Anyone who is an employee of a company or needs employee privileges requires an internal license. For example, Acme Insurance uses Salesforce as its CRM. The Acme sales and service teams, who are full-time employees, need an internal license to log in to Salesforce to do their day-to-day work.

Acme uses consultants to take care of the company’s Salesforce setup and administration. The consultants also need internal licenses, even though they aren’t Acme employees. Other users who need an internal license to the Acme org are the company’s accountants and lawyers, who also work for other companies, to access the company’s information. The key point is that you’re treating all these users as employees. Acme is granting the same privileges to employees and consultants and is fine with the broader data and permission access.

If your company is using a custom app to allow internal users to access CRM data, you can use the Salesforce Platform Login license, instead of buying a seat-based license. The Salesforce Platform Login license allows you to pay for internal user access by login.

## When Do Customers Use External Licenses?

Use external licenses for anyone outside your company who you want to:

- Limit access to your data
- Restrict privacy or security and sharing considerations
- Provide a more limited set of permissions (for example, can’t manage other users in the org or have access to modify all data)
- Limit access to a subset of information that is contained in your org

For example, a broker could need access only to a subset of information in your org. Acme has an internal sales team, but it also has independent brokers who sell Acme products. The brokers must access leads and opportunities, but they don’t need to see the company’s internal Chatter feeds or cases.

Other examples of Acme users who could need external licenses are:

- End customers (that is, customers of Acme)
- System integrators
- Franchisees
- Resellers
- Distributors
- Wholesalers
- Retailers
- Agents
- Dealers
- Anyone in the Acme sphere who isn’t an employee

These Experience Cloud licenses are only to be used by external users. Don’t assign them to internal employees or contractors.

- External Apps
- External Apps Login
- Channel Account
- Customer Community
- Customer Community Login
- Customer Community Plus
- Customer Community Plus Login
- Partner Community
- Partner Community Login

## Why Not Use Internal Licenses for External Use Cases?

Internal licenses provide broader access to your company data and information. The incorrect use of an internal license for an external use case can provide external users unwanted or inappropriate access to your data and records.

Internal license types are built with one use case in mind: a company employee or consultant that needs access to company data in the Salesforce org.

External license types are created for a multitude of use cases and include [an added security](https://trailhead.salesforce.com/en/content/learn/projects/communities_share_crm_data) level not available with internal licenses.

The best practice for any org is to use external licenses for external use cases, and internal licenses for internal use cases.

#### See Also

- [Standard User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&release=264.0.0&type=5 "Standard user licenses provide internal users access to Salesforce. These licenses include the Salesforce and Platform user licenses. Salesforce user licenses are for users who need full access to Salesforce CRM objects and AppExchange apps. Platform user licenses are for users who need access to custom apps but don’t need full access to standard CRM objects.")
- [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5 "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.")