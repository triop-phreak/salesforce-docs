---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdecfceab83004849d0d4812f8dfb097eaa3b6795e9fd06f8103dafb1ca6bd5a
title: Optimize Code with ApexGuru
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_apexguru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_apexguru.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1357e683c897ed1548abaaf08709045e7b3ec8fc38fd842bc5fdeb9a06ba05
description: ApexGuru introduces generally available support in DX MCP. Detect and fix antipatterns directly within agentic IDE workflows. This update adds GPT-4.1 powered detection for advanced antipatterns like Redundant SOQL, DML in Loops, and SOQL in Loops. Also, new Test Case Insights help you identify inefficient test code to improve overall coverage and quality. The Salesforce Code Analyzer extension enables real-time scanning during the development lifecycle.
products:
  - Cross Cloud
release: "262"
---
# Optimize Code with ApexGuru

ApexGuru introduces generally available support in DX MCP. Detect and fix antipatterns directly within agentic IDE workflows. This update adds GPT-4.1 powered detection for advanced antipatterns like Redundant SOQL, DML in Loops, and SOQL in Loops. Also, new Test Case Insights help you identify inefficient test code to improve overall coverage and quality. The Salesforce Code Analyzer extension enables real-time scanning during the development lifecycle.

**Where:** ApexGuru is available at no additional cost in all major edition production and full sandbox environments. Access it in all Signature, Scale Test, and Partner Large Data Volume (LDV) orgs.

**How:** From Setup, in the Quick Find box, enter Scale, and then click **Scale Center**. Go to Scale Insights, and click **ApexGuru Insights**.

You can also right-click a `.cls` file in an IDE and select **Scan Selected File for Performance Issues with ApexGuru using the Salesforce Code Analyzer**. ApexGuru works in DX MCP via the `scale-products` toolset. Use the `scan_apex_class_for_antipatterns` tool to analyze Apex classes within MCP-enabled IDEs and agentic workflows.