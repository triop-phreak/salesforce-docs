---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 983832bd20e05127a7dba3c4b9d5c4a80a68b79194868cf135f29fe4c3f6a79a
title: Repair Order Resource Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/guides/Resource_mappings/repair-order-resource-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/guide/repair-order-resource-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 034f156cfbfa2f1c6fe8dceec21e734bd2306c9f3269605059dfca9bb688949b
products:
  - Automotive
---
# Repair Order Resource Mapping

Here are the Salesforce objects that are mapped to RepairOrder BOD:

- WorkOrder
- WorkOrderLineItem
  - WorkOrderLineItem.WorkOrderId

## WorkOrder

| Field       | Salesforce Mapping                   | Required | Field Path                                                                                                           |
| :---------- | :----------------------------------- | :------- | :------------------------------------------------------------------------------------------------------------------- |
| City        | CityName                             | No       | RepairOrder.RepairOrderHeader.DealerParty.SpecifiedOrganization.PostalAddress.CityName                               |
| Country     | CountryID                            | No       | RepairOrderHeader.DealerParty.SpecifiedOrganization.PostalAddress.CountryID                                          |
| Description | StatementDescription                 | No       | RepairOrder.Job.Statement.StatementDescription                                                                       |
| Duration    | LaborActualHoursNumeric              | No       | RepairOrder.RepairOrderHeader.LaborActualHoursNumeric                                                                |
| EndDate     | RepairEndDate                        | No       | RepairOrder.RepairOrderHeader.RepairEndDate                                                                          |
| PostalCode  | Postcode                             | No       | RepairOrder.RepairOrderHeader.DealerParty.SpecifiedOrganization.PostalAddress.Postcode                               |
| Priority    | RepairOrderPriorityCode              | No       | RepairOrder.RepairOrderHeader.RepairOrderPriorityCode                                                                |
| StartDate   | RepairStartDate                      | No       | RepairOrder.RepairOrderHeader.RepairStartDate                                                                        |
| State       | StateOrProvinceCountrySub-DivisionID | No       | RepairOrder.RepairOrderHeader.DealerParty.SpecifiedOrganization.PostalAddress.'StateOrProvinceCountrySub-DivisionID' |
| Status      | StatusCode                           | No       | RepairOrder.RepairOrderHeader.RepairOrderStatus.StatusCode                                                           |
| Street      | StreetName                           | No       | RepairOrder.RepairOrderHeader.DealerParty.SpecifiedOrganization.PostalAddress.StreetName                             |
| Subject     | OperationName                        | Yes      | ProcessRepairOrderDataArea.RepairOrder.Job.OperationName                                                             |
| Tax         | TaxAmount                            | No       | RepairOrder.RepairOrderHeader.Tax.TaxAmount                                                                          |
