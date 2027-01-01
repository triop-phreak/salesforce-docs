---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 075fb74abb2ef6581b011580ac9ecefc8ffb90fc25bcef676395dca841dd8cc9
title: Integration to Show Availability of Ad Placements in Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c880147fbdd6d887a97b9f5a2ce0979ffc9411ab7d2b033e6da754e03e44aaa
description: Advertising Sales Management provides media planners the ability to check the status of ad placements in the publisher's external ad servers while preparing media plans. The availability status is represented by icons on the Available Status column of the Ad Placements table in media plans. System integrators with the help of admins must complete a set of tasks to display availability status of ad placements in media plans.
products:
  - Media
release: "264"
---
# Integration to Show Availability of Ad Placements in Media Plans

Advertising Sales Management provides media planners the ability to check the status of ad placements in the publisher's external ad servers while preparing media plans. The availability status is represented by icons on the Available Status column of the Ad Placements table in media plans. System integrators with the help of admins must complete a set of tasks to display availability status of ad placements in media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Overview of Tasks Involved in Displaying Ad Placement Availability Status in Media Plans

To enable media planners to view the availability status of ad placements in media plans, admins and system integrators must complete a set of tasks:

 
| Task | Owner |
| --- | --- |
| Add picklist values for the different availability statuses | Admins |
| Create an integration definition to make callouts to external ad server to get ad placement availability details | System integrators |
| Create a process to display availability status of ad placements in media plans | System integrators |

Admins can also customize the Ad Placement table in media plans include the Available Ad Server Units field from Ad Quote Line to display the count of available units for ad placements retrieved from the external ad server.

## Picklist Values for Availability Statuses

On a media plan, the availability status of ad placements are indicated by [Lightning Design System utility icons](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons/b/586464). Each icon is tied to a picklist value in the Availability Status field of the Ad Quote Line object. Admins must add these picklist values for the Availability Status field:

 
| Picklist Value API Name | Lightning Design System Icon |
| --- | --- |
| AVAILABILITY\_STATUS\_AVAILABLE | success |
| AVAILABILITY\_STATUS\_NOT\_AVAILABLE | ban |
| AVAILABILITY\_STATUS\_PARTIALLY\_AVAILABLE | away |
| AVAILABILITY\_STATUS\_OVERBOOKED | circle |
| AVAILABILITY\_STATUS\_NOT\_APPLICABLE | error |

Though the icons are displayed based on the API names of the picklist values, the admins can specify picklist labels that align with the terminology used by the publisher's sales team. For example, the label for the AVAILABILITY\_STATUS\_NOT\_AVAILABLE picklist value can be Completely Booked.

## Integration Definition to Make External Ad Server Callouts

System integrators must create a named credential and an integration definition to make callouts that retrieve ad placement availability information from the publisher's external ad server. The named credential stores the credentials of the external ad server and the integration definition stores the resource to which callouts are made to retrieve ad placement availability information. See [Create a Named Credential for External Callouts](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_named_credential.htm&release=264.0.0&type=5 "Named credentials enable system integrators to store the credentials of the external systems to which callouts are made. In case of publishers, system integrators must create a named credential for the external ad server instance or the middleware that connects Salesforce and the external ad server instance. For example, if media planners check ad placement availability and sales reps send ad campaign orders to the publisher’s external ad server instance, the system integrator must create a named credential for the external ad server.") and [Integration Definition for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition.htm&release=264.0.0&type=5 "Integration definitions are the connective tissue between Salesforce and external systems. Integration definitions enable various Salesforce capabilities such as Dynamic Revenue Orchestrator, Salesforce Flow, and Mulesoft Direct apps make callouts to external systems. Advertising Sales Management comes with a standard provider that you can use to configure an integration definition for your ad sales business processes or you can create an Apex-based integration definition.").

When a media planner checks for ad placement availability on a media plan in Salesforce, the integration definition is executed to get the availability information from the external ad server instance. After the ad placement availability information is retrieved from the external ad server instance, these three fields in the ad placement's related Ad Quote Line are updated:

 
| Field | Value |
| --- | --- |
| Total Ad Server Units | The integration definition adds or updates the total units of the ad placement in the inventory. |
| Available Ad Server Units | The integration definition adds or updates the number of units of the ad placement that are available to serve advertisements from the inventory. |
| Last Availability Check | The integration definition adds or updates the date and time when a callout was made to the external ad server instance to check for the available units of the ad placement in the inventory. |

During the interim when the integration definition makes the required callouts and updates the ad quote lines, the Available Status column displays an icon to inform media planners that the availability check is in progress. The icon isn't displayed automatically when the callout is in progress, the icon is displayed when media planners or sales reps refresh the media plan during the process.

By default, media planners can select the ad placements for which they want to check availability and then click the Check Availability bulk action in a media plan. The bulk action automatically triggers the integration definition. If system integrators want to check for ad placement availability from a custom component, page, or button, system integrators can use the [Execute External Ad Sales Request action](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_flow.htm&release=264.0.0&type=5 "Advertising Sales Management provides the Execute External Ad Sales Request action in Salesforce Flow to enable system integrators to automate the process of sending advertisement campaign order information to external ad server instances. Unlike Dynamic Revenue Orchestrator, the action can be used in a flow that sends order data to ad servers in real-time or in batches as part of a larger business process. For example, if system integrators have already set up a flow to send updated advertiser and agency information to the ad server every night, they can add the Execute External Ad Sales Request action to the flow to ensure that order data is also sent at the same time.") in their custom implementation.

## Process to Show Availability Status of Ad Placements in Media Plans

System integrators must design a custom process that sets the availability status of ad placements after the availability information is retrieved from the external ad server and added to the ad placement's related ad quote line. System integrators can work with the sales team to understand when to set the status of ad placements as available, partially available, not available, and overbooked.

The process that system integrators configure must complete these tasks:

- Decide the availability status of ad placements based on the available units in comparison to the total units in the ad server.
- Set the calculated status of the ad placement in the Availability Status field of the related ad quote line.
- Set the status of placements which don't have availability information such as production charges to not applicable.

After the Availability Status of ad quote lines are set, the media plan automatically displays the corresponding availability status icons in the Availability Status column of media plans.