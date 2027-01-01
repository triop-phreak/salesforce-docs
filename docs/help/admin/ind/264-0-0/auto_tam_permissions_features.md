---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6371c091607747a37624d9784ca53b504ac0c5382bd16e779a201f60d9076f10
title: Permissions and Features for Appraisal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_permissions_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_permissions_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f363c36cd38c05a0df260311a1ed70ae78646a9df325e60bcac73cd124767850
description: Review the features that you must enable and the permissions you must assign to use Appraisal Management.
products:
  - Automotive
release: "264"
---
# Permissions and Features for Appraisal Management

Review the features that you must enable and the permissions you must assign to use Appraisal Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Enable Features

Enable these features to get started with Appraisal Management. Before you enable the features as an admin, make sure you have the Automotive Foundation User permission set assigned to yourself and you have the System Administrator profile.

 
| Feature | Description |
| --- | --- |
| Setup> Feature Settings> Automotive Settings> Automotive | Turn on Automotive to access appraisal management features. |
| Setup> Feature Settings> Appraisal Management Settings> Appraisal Management | Turn on Appraisal Management to access the data model and the various records for appraisal management. |
| Setup> Feature Settings> Appraisal Management Settings> Automotive Components for Appraisal Management | Turn on Automotive Components for Appraisal Management to access the Omnistudio components such as the guided flows for appraisal management. |

## Permission Sets and User Permissions

Assign permission sets to user profiles based on what their roles are.

 
| Roles and Responsibilites | Permission Sets |
| --- | --- |
| Sales Reps at Original Equipment Manufacturers | Clone the Automotive Foundation User permission set and assign the Manage Appraisals and Valuations user permission to all internal users. |