---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58f2898ceaebe84cc459261bbe56c316a3027d23d1ea0ebef3eac3fa53b3a218
title: Employee Concierge Data Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkdw-data-triggers.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkdw-data-triggers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59fe53481a34ac6520ec101bd6c26dd3920623c871b19ebff253417526380e68
products:
  - Work.com
---

# Employee Concierge Data Triggers

When the Employee Concierge managed package is installed, data triggers on the Employee and Case objects are added. We recommend using the default settings for the Employee Concierge triggers.

## Case Trigger

When a new ticket is created, `wkdw__CaseTrigger` automatically shares that ticket with the associated employee.

## Employee Trigger

When a new employee record is added in your org, `wkdw__EmployeeTrigger` creates a person account. This trigger also updates an existing person account if the related employee record is edited.

## Impact of Enabling or Disabling Employee Concierge Triggers

By default, `wkdw__CaseTrigger` and `wkdw__EmployeeTrigger` are enabled in your org. Although it’s possible to edit these settings, we recommend using the default trigger settings. Employee Concierge features don’t work as expected unless your org uses the default trigger settings.

If `wkdw__CaseTrigger` is disabled, any case created by or for an employee isn't automatically shared with that person. Cases created when the trigger is disabled must be manually shared for an employee to access the related tickets. Disable or re-enable this trigger using the Case Sharing Disabled option (wkdw\_\_IsCaseSharingDisabled\_\_c) found under the Custom Settings menu in your org.

If `wkdw__EmployeeTrigger` is disabled, person account records aren’t created or updated when you add or update employee records. If you add or edit employee records after disabling the trigger, use the Concierge Settings sync option to create or update person accounts. Disable or re-enable this trigger using the Employee Person Account Sync Disabled option (wkdw\_\_IsPersonAccountSyncDisabled\_\_c) found under the Custom Settings menu in your org.
