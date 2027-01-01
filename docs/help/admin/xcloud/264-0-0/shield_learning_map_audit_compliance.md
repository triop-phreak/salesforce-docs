---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08bf9d8edb82f9bf3b479f35609c7dddfc4bd113a38695325a41d1ae0ba87c6d
title: Use Shield to Meet Auditing and Compliance Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_learning_map_audit_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_learning_map_audit_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a199f6ad45e0d1d87b9e0cc1f44cfe0f350ce0cc9585562f49b234ec68c10d5
description: Audits are a critical step in meeting data governance and compliance requirements. Shield and non-Shield features combine to help you track field history, create data retention policies, store event data, and keep tabs on important changes like encryption key rotation.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Shield to Meet Auditing and Compliance Requirements

Audits are a critical step in meeting data governance and compliance requirements. Shield and non-Shield features combine to help you track field history, create data retention policies, store event data, and keep tabs on important changes like encryption key rotation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_get_started.png" alt="Play icon in a circle"></span><strong>Basic Auditing with non-Shield Features</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&amp;type=5&amp;language=en_US" target="_blank">Track Field
                History</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.field_history_workflow_examples.htm&amp;type=5&amp;language=en_US" target="_blank">Field History Tracking Examples</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&amp;type=5&amp;language=en_US" target="_blank">Monitor Setup Changes with Setup Audit Trail</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_analyze_2.png" alt="Magnifying glass in a circle"></span><strong>Audit Usage with Shield</strong></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats.htm&amp;release=264.0.0&amp;type=5" title="The Encryption Statistics page provides an overview of all data encrypted with Shield Platform Encryption. This information helps you to stay on top of your key rotation and management tasks. You can also use encryption statistics to identify which objects and fields you may want to update after you rotate your key material.">See How
                Much of Your Data is Encrypted</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_key_maintenance_and_auditing_for_ekm.htm&amp;release=264.0.0&amp;type=5" title="Common key operations include auditing, deactivating, reactivating, rotating, and checking the connection to your external keys. These operations affect the keys identified in your Salesforce setup. The original keys in the external KMS are managed by a separate external process.">Key Maintenance and Auditing for External Key Management
                (EKM)</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.field_history_explorer.htm&amp;type=5&amp;language=en_US" target="_blank">View Field Value Changes with Field History
                Explorer</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&amp;type=5&amp;language=en_US" target="_blank">Extend Field History Tracking with Field Audit
                Trail</a></p>
            <p><em>Trailhead</em>
              <a href="https://trailhead.salesforce.com/content/learn/modules/field-audit-trail-basics" target="_blank">Field Audit Trail Basics</a>
            </p>
            <p style="margin-bottom:0;"><em>Field
                Audit Trail Implementation Guide:</em>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.field_history_retention.meta/field_history_retention/field_history_workflow_examples.htm" target="_blank">Example Field Audit Trail Implementations
              </a>
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_explore_end_1.png" alt="Compass in a circle"></span><strong>Address Security Compliance Requirements with Shield</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_work_with_external_key_material.htm&amp;release=264.0.0&amp;type=5" title="So you can maintain more complete control over your key material, Salesforce offers you three options: BYOK (Bring Your Own Key), EKM (External Key Management), and the Cache-Only key service.">Work with External Key Material</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_apex.htm&amp;release=264.0.0&amp;type=5" title="Use Setup to create an transaction security policy that uses Apex. You can specify an existing Apex class or create an empty class that you then code. The Apex class must implement the TxnSecurity.EventCondition interface.">Make Custom Transaction Security Policies</a></p>
            <p><em>REST API
                Developer Guide:</em>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/event_log_file_delete.htm" target="_blank">Delete Event Monitoring Data</a>
            </p>
            <p style="margin-bottom:0;"><em>Field
                Audit Trail Implementation Guide:</em>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.field_history_retention.meta/field_history_retention/field_history_delete.htm" target="_blank">Delete Field History and Field Audit Trail
                Data</a>
            </p>
          </td>

        </tr>
      </tbody>
    </table>