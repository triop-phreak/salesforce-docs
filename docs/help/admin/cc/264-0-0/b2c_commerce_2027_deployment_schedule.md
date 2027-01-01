---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a615bc2d15a0134d90e1ccab1388a868bdc425b75093701a47f96fc022bae9
title: B2C Commerce 2027 Deployment Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_commerce_2027_deployment_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_2027_deployment_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fa3684688e1f24c7f2c2c0269efa52ab67299a6e96eda6a08933db5eed51fa1
description: To uphold our commitment to customer trust and to make sure that our B2C Commerce releases meet our rigorous standards, we deploy the B2C Commerce major releases to customers in phases. See the Deployment table for information about which instances are included in each major release phase.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce 2027 Deployment Schedule

To uphold our commitment to customer trust and to make sure that our B2C Commerce releases meet our rigorous standards, we deploy the B2C Commerce major releases to customers in phases. See the Deployment table for information about which instances are included in each major release phase.

B2C Commerce deployment dates are subject to change, but deployment typically happens within 1-2 weeks of the published date. We update these dates as soon as we’re aware of changes.

GA (Production) phases are organized by geographic region, with each phase deploying both 1st Party and Hyperforce instances for that region. Production releases occur between 2:00 AM - 7:00 AM local Point of Delivery (POD) time.

On-Demand Sandbox releases occur in 2:00 AM - 7:00 AM windows:

- ODS-US - EST
- ODS-AP - JST
- ODS-EU - BST

B2C Commerce 2027 Deployment Schedule–Releases 27.1 - 27.10           
| Deployment | 27.1 | 27.2 | 27.3 | 27.4 | 27.5 | 27.6 | 27.7 | 27.8 | 27.9 | 27.10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Included in Salesforce Release Notes | Winter ’27 | Spring ’27 | Spring ’27 | Spring ’27 | Spring ’27 | Summer ’27 | Summer ’27 | Summer ’27 | Summer ’27 | Winter ’28 |
| Preview | Dec-08 (Tue) | Jan-26 (Tue) | Feb-23 (Tue) | Mar-23 (Tue) | Apr-20 (Tue) | May-18 (Tue) | Jun-17 (Thu) | Jul-20 (Tue) | Aug-17 (Tue) | Sep-28 (Tue) |
| Preview Update | Dec-17 (Thu) | Feb-02 (Tue) | Mar-02 (Tue) | Mar-30 (Tue) | Apr-27 (Tue) | May-25 (Tue) | Jun-24 (Thu) | Jul-27 (Tue) | Aug-24 (Tue) | Oct-05 (Tue) |
| GA Phase 0: Australia | Jan-05 (Tue) | Feb-09 (Tue) | Mar-09 (Tue) | Apr-06 (Tue) | May-04 (Tue) | Jun-03 (Thu) | Jul-01 (Thu) | Aug-03 (Tue) | Aug-31 (Tue) | Oct-12 (Tue) |
| GA Phase 1: Japan and India | Jan-07 (Thu) | Feb-11 (Thu) | Mar-11 (Thu) | Apr-08 (Thu) | May-06 (Thu) | Jun-08 (Tue) | July-08 (Thu) | Aug-05 (Thu) | Sep-02 (Thu) | Oct-14 (Thu) |
| GA Phase 2: EMEA | Jan-14 (Thu) | Feb-18 (Thu) | Mar-18 (Thu) | Apr-15 (Thu) | May-13 (Thu) | Jun-15 (Tue) | Jul-15 (Thu) | Aug-12 (Thu) | Sep-23 (Thu) | Oct-21 (Thu) |
| GA Phase 3: AMER | Jan-21 (Thu) | Feb-25 (Thu) | Mar-25 (Thu) | Apr-22 (Thu) | May-20 (Thu) | Jun-22 (Tue) | Jul-22 (Thu) | Aug-19 (Thu) | Sep-30 (Thu) | Oct-28 (Thu) |

Deployment Types   
| Deployment type | environment | description |
| --- | --- | --- |
| Preview | Sandbox > ODS | Introduces the next major version for testing with custom code. |
| Preview Update | Sandbox > ODS | Delivers bug fixes needed before the GA release. This same build is also used for the GA release. |
| GA (Production) | Primary Instance Groups (PIGs): 1st Party and Hyperforce | Releases the new major version for Production use. |