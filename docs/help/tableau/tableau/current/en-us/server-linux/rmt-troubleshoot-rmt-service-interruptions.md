---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19a288fe2d344a4dd4127ca50094a1fcd959a1ec72f17987f914949b4b2f6144
title: Troubleshoot RMT Server Service Interruptions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c97b27e61ab8f9806555f9be4d4521ed752d38dae2afe74c953266c6133db34
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot RMT Server Service Interruptions

You may be experiencing service interruptions due to RMT Server stopping on a regular basis. This is most likely because Resource Monitoring Tool has been configured with service accounts that do not conform to your internal IT policies. Many IT departments employ automation tools that will revoke privileges on accounts that are deemed non-compliant with their standards, and are the cause for the service interruptions.

**Temporary solution:** Restart RMT Server by running `rmtadmin start -master`.

**Long term solution:** You can either configure the Resource Monitoring Tool to run under an account that is compliant with your internal governance policies (recommended), or alternatively, work with your IT department to obtain an exception from the policy.

## Who can do this

You need to be a Administrator on the machine and be a Resource Monitoring Tool Administrator in order to make configuration and database changes.