---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ac03ee30812f84adc5acb79c36abec12ef3a687b92a53cb2c28df51915f71a8
title: Unify Profiles with Your MDM Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/d360_a_identity_resolution_unify_profiles_mdm_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.d360_a_identity_resolution_unify_profiles_mdm_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8e20315af09bcb862b22b9544cca50f817c883e174e87b4177bb5421ac11902
description: Use your master data management (MDM) golden records as the base for unified profiles in Data 360. Import profiles that your MDM matched, or link MDM records to engagement data that your MDM doesn't manage.
products:
  - Data 360
release: "264"
---
# Unify Profiles with Your MDM Records

Use your master data management (MDM) golden records as the base for unified profiles in Data 360. Import profiles that your MDM matched, or link MDM records to engagement data that your MDM doesn't manage.

If your MDM system decides which customer records belong together, bring those decisions into Data 360 identity resolution instead of rebuilding them with match rules. When a unified profile includes an MDM record, the MDM ID becomes the unified profile ID. Your Agentforce agents, segments, and activations then work from the golden record that your business trusts. To ground agents on these profiles, build a data graph on the Unified Individual or Unified Account data model object (DMO).

## Compare the MDM Options

When you create an identity resolution ruleset, Data 360 offers two options. Choose based on how much of your Data 360 profile data your MDM system manages.

  
|   | Import Prematched Profiles | Unify Unmatched Records |
| --- | --- | --- |
| When to Choose | Your MDM system manages every profile in Data 360. | Data 360 also has profiles that your MDM system doesn't manage, such as anonymous web visitors or early prospects. |
| Typical Use Cases | B2B | Real-time and personalization |
| Match & Reconciliation Rules | Don't run | Run only on key rings without an MDM record |
| Unified ID | Always the MDM ID | The MDM ID when the key ring contains an MDM record; otherwise, a generated ID |
| Supported Objects | Individual, Account | Individual, Account |
| Identity Resolution Cost | None | Standard consumption |

Import Prematched Profiles doesn't consume credits for identity resolution processing because it uses the matches that your MDM system made. Ingestion, storage, segments, activations, and data graphs use standard Data 360 consumption. Unify Unmatched Records with a Trusted Source keeps your MDM records as mastered and runs your match and reconciliation rules to link your other profiles to those MDM records.

## What Each Option Needs

Both options use the Identity Match DMO to load your MDM decisions. The Identity Match DMO contains one row for each pair of source record ID and MDM ID. The source record ID, such as a contact ID or lead ID, maps to the Record field, and the MDM ID maps to the Matching Record field. Both options also need your MDM data mapped to the Individual or Account DMO and to at least one contact point DMO, such as Contact Point Email. Data 360 automatically creates an Identity Link DMO that connects each source record to its unified profile.

For Unify Unmatched Records, you also mark the data lake objects (DLOs) that contain your MDM data as a Trusted Source. The Trusted Source tells the ruleset which records are the source of truth.

## How Identity Resolution Treats MDM Records

When a ruleset uses a Trusted Source, identity resolution handles each key ring based on whether it contains an MDM record. A key ring is the group of source records that represent one customer.

- Key ring with an MDM record: The MDM record wins. Data 360 keeps the record exactly as your MDM system defined it, profile attributes come from the MDM record, and the unified ID is the MDM ID.
- Key ring without an MDM record: Your match rules, reconciliation rules, and ID generation apply as usual.

Each key ring holds at most one MDM ID. If your MDM system decides that two records are different customers, the records stay in separate unified profiles, even when other data, such as an exact name match, links them.

A unified ID can change. If an MDM record joins a key ring that contains a generated ID, the unified ID changes to the MDM ID. Because the unified ID can change, Data 360 doesn't federate unified IDs to downstream systems. Avoid using the unified ID as a persistent key in other systems.