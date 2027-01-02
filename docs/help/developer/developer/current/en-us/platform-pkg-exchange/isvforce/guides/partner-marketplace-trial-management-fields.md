---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af59428054469a73876f85c3a94836ef6e8623b27d530c4c4479e88f358a48af
title: Trial, Management, and Subscriber Fields on Tenant License Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-trial-management-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-trial-management-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697e3a12732065317b6337eb5755d5049bec2906b70f5ac72df7d2a0b1d961cb
products:
  - AppExchange
---

# Trial, Management, and Subscriber Fields on Tenant License Records

Tenant license records in the AgentExchange Go-To-Market (GTM) app show trial, management, and subscriber details about a customer's license. The definitions below explain what each field means.

Each tenant license record contains the fields described below, which together capture the key details of that license.

**Management Expiration Date:** The date the current management period ends, as shown in the Partner Business org (PBO). This date reflects the PBO time zone and can differ from the subscriber's contracted end date.

**Management License Status:** The current status of the subscriber's license, as shown in the PBO.

**Management Provisioned Seat:** The total number of licenses available to be assigned to users in the customer's organization, as shown in the PBO.

**Management Start Date:** The date the current management period began, as shown in the PBO. This date reflects the PBO time zone and can differ from the subscriber's original install date.

**Partner Tenant Package:** The identifier that links this record to the package installed in the subscriber's tenant.

**Subscriber Expiration Date:** The date the customer's licenses are set to expire. The customer loses access to package features after this date.

**Subscriber License Status:** The current status of the customer's license (for example, Active, Expired, or Suspended). The status changes from Trial to Active when you convert the trial to a paid license.

**Subscriber Provisioned Seats:** The total number of licenses available to be assigned to users in the customer's organization.

**Trial Expiration Date:** The date the current trial period ends. The customer loses access to package features after this date.

**Trial Seats:** The number of seats available during the trial period.

**Used Seats:** The number of provisioned subscriber licenses currently assigned to users in the customer's organization.
