---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3715d363a0565059f4f0378d469594fadde8c057c08bc14f228fe66da85881a4
title: Troubleshoot RMT Server Service Interruptions
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60be87d02873214dae14505bce575d48a676417fd24dddd2a14ff9246e358fce
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot RMT Server Service Interruptions

You may be experiencing service interruptions due to RMT Server stopping on a regular basis. This is most likely because Resource Monitoring Tool has been configured with service accounts that do not conform to your internal IT policies. Many IT departments employ automation tools that will revoke privileges on accounts that are deemed non-compliant with their standards, and are the cause for the service interruptions.

**Temporary solution:** Restart RMT Server by running `rmtadmin start -master`.

**Long-term solution:** You can either configure the Resource Monitoring Tool to run under an account that is compliant with your internal governance policies (recommended), or alternatively, work with your IT department to obtain an exception from the policy.

## Who can do this

You need to be an Administrator on the machine and be a Resource Monitoring Tool Administrator in order to make configuration and database changes.