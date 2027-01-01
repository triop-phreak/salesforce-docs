---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e201d408294adbcf35021fc2cebc9011e6665021fb7b24a300cdc4be3e8cb665
title: Troubleshooting Batch Configuration in Shield Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_troubleshooting_batch_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_troubleshooting_batch_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 906ade8b3e320fec523e26fc9a525562b92100fa513c19e31bbdaf16b9f7c4bc
description: If you encounter issues while using the Shield Extension, there are some troubleshooting batch configurations that can sometimes help you.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshooting Batch Configuration in Shield Extension

If you encounter issues while using the Shield Extension, there are some troubleshooting batch configurations that can sometimes help you.

## History Retention Policy Manager

- FHRP Objects per Fields Request: FHRP is the number of fields Secure requests in a single batch. A higher value sometimes causes an apex error. Lowering the value of FHRP sometimes fixes the issue.

## Platform Encryption Analyzer

- ObjectRelationshipsBatch: Salesforce orgs with a large number of Object Relationships sometimes encounter heap size errors while running Platform Encryption Analyzer jobs. The default value for ObjectRelationshipsBatch is 200. Lowering the batch value sometimes fixes these errors.
- ShieldAcceleratorAnalyzerBatch: Large numbers of encryption blockers sometimes encounter heap size errors while running Platform Encryption Analyzer jobs for their Fields. The default value for ShieldAcceleratorAnalyzerBatch is 500. Lowering the batch value sometimes fixes these errors.
- PEA getFields: If the Platform Encryption Analyzer fails to load, open the developer console for your browser and look for an error labeled CPU Time Limit Exceeded. If the error is present, using the getFields metadata option in Batch Configuration sometimes fixes the issue. By default, getFields is set to a value of 10. Decreasing this value, pulling fewer objects at a time, helps to resolve page loading issues. Lower values increase load times because fewer objects are pulled at a time.
- FlowParserBatch: Large amounts of data in the Process Flows sometimes cause heap size errors while running Platform Encryption Analyzer jobs. The default value for FlowParserBatch is 50. Lowering the batch value sometimes fixes these errors.
- ReportFilterParserBatch: Having over 25,000 reports sometimes causes heap size errors while running Platform Encryption Analyzer jobs. The default value for ReportFilterParserBatch is 50. Lowering this value sometimes fixes these errors.
- PEA OrgSnapshot: Having a large number of fields sometimes causes heap size errors while running Platform Encryption Analyzer jobs. The default value for PEA OrgSnapshot is 200. Lowering this value sometimes fixes these errors.
- PEA Batch Promises: If the Who Sees What Explorer fails to load, open the developer console for your browse. Look for an error labeled Visualforce Exception or transaction aborted: timeout. If the error is present, using the PEA Batch Promises configuration option in Batch Configuration sometimes fixes the issue. By default, Batch Promises is set to a value of 10. Decreasing this value, pulling fewer objects at a time, helps to resolve page loading issues. Lower values increase load times because fewer objects are pulled at a time.