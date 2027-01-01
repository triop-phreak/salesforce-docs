---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ca615dd2ffd4af84aa8f0431c3d3f723fa3128604908052344721596a80b6aa
title: Omnistudio Design Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_design_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_design_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9239d8faebe76b74bc828007045105a417b6e4c8f7b6c9cf1415a4f16e5c685
description: Use Omnistudio Design Assistant to get real-time feedback on component health, design quality, complexity, performance, and best practices during the design stage of your Flexcards and Omniscripts. Use this feedback to create or refine the Omniscript and Flexcard designs, and use the system resources more optimally to prevent issues such as high latency, low throughput, and resource overuse during the design stage, and potential run-time failures.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Design Assistant

Use Omnistudio Design Assistant to get real-time feedback on component health, design quality, complexity, performance, and best practices during the design stage of your Flexcards and Omniscripts. Use this feedback to create or refine the Omniscript and Flexcard designs, and use the system resources more optimally to prevent issues such as high latency, low throughput, and resource overuse during the design stage, and potential run-time failures.

The visual indicators and notifications that appear on Flexcards and Omniscripts help you identify and resolve design inefficiencies in real time. For example, the recommended number of Action Block elements in an Omniscript is 6, and the maximum recommended number is 10. If you exceed this limit by adding a seventh Action Block element, an informational message icon ![info\_icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omnistudio_design_validator_info.png) appears on the Omniscript designer. Similarly, when you add the 10th Action Block element, a warning message icon ![info\_icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omnistudio_design_validator_warning.png) appears on the designer. When you click the icon, it shows the number of informational messages or warning messages, and provides a link to a detailed report in the Design Assistant panel. After reviewing the report, you can take the necessary steps to manage your resources and implement best practices, and keep them within the recommended limit.

For more information about the recommended limits for Flexcards and Omniscripts, see [Recommended Limits](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_design_assistant_recommended_limits.htm&release=264.0.0&type=5 "When you approach, reach, or exceed the recommended limits while using Flexcards and Omniscripts, an informational or warning message appears on the Omnistudio UI. For more information, click the informational or warning message icon.").

Omnistudio Design Assistant:

- Provides a comprehensive report of the Flexcard and Omniscript design alerts, if any.
- Shows real-time, actionable alerts within the Omnistudio designers through visual indicators to highlight performance, complexity, component health, and potential issues.
- Assesses the complexity of the component by measuring the number of elements, data sources, actions, and other factors. This information helps you to simplify complex components.
- Proactively checks the design for best practices, identifies common issues and deviations, and provides feedback to help you align the design with best practices.

## Benefits

Omnistudio Design Assistant significantly enhances the design experience within Omnistudio, and helps you create optimized, high-performing components while adhering to best practices.

Omnistudio Design Assistant offers these benefits.

- Design consistency: Promotes consistent design standards by validating component designs against best practices, promoting uniformity, ensuring the creation of high-quality components, and reducing maintenance overhead.
- Enhanced efficiency: Minimizes time spent on debugging and testing, streamlining the design process.
- Real-time feedback: Provides real-time feedback on component health, performance, and complexity. This immediate insight helps you make informed decisions during the design process, reducing the need for extensive rework.
- Error prevention: Detects when component size limits are likely to exceed, and provides actionable alerts, preventing runtime errors.
- Simplified onboarding: Provides dynamic alerts and recommendations, helping new users quickly learn best practices and align with design standards.
- Best practices suggestions: Helps you adhere to best practices and create efficient, high-quality components while minimizing technical inaccuracies.

- **[Monitor and Manage Your Flexcards and Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_design_validator_monitor_manage_flexcards_and_omniscripts.htm&release=264.0.0&type=5)**  
    Use Omnistudio Design Assistant to monitor and proactively manage the overall health of your Flexcards and Omniscripts during the design stage, and implement best practices.