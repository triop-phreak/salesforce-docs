---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daabe0527cb963d49d530ab9e09c512ad0da84940a8a8a28f464888db97b186e
title: Enhanced Scheduling and Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_eso.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_eso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d63c62e75bf81325e347725e630b5916d38a38546210d0ccc39a1ea44685d36a
description: Benefit from advanced features and better schedule quality with Enhanced Scheduling and Optimization.
products:
  - Cross Cloud
release: "264"
---
# Enhanced Scheduling and Optimization

Benefit from advanced features and better schedule quality with Enhanced Scheduling and Optimization.

- **[Seamlessly Book and Schedule Multiday Service Appointments](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_multiday_scheduling.htm&release=264.0.0&type=5)**  
    Increase productivity by booking and scheduling appointments that span multiple days. Enhanced Scheduling and Optimization services, including the Schedule, Get Candidates, Optimize, and Book Appointment actions, now fully support multiday appointments with arrival window commitments. For example, you can now book appointments for long installation jobs without needing workarounds. A maximum search horizon of 30 days is supported, and appointments must fit completely within that window to appear as available slots. For example, if you search a 30-day horizon for a 7-day appointment, slots in the last 6 days of the horizon don't appear.
- **[Improve Productivity and Efficiency by Optimizing Multiday Service Appointments](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_multiday_optimization.htm&release=264.0.0&type=5)**  
    Reduce visits per asset, increase resource utilization, lower travel costs, and build reliable schedules without manual cleanup. The optimization engine can now shift and drop multiday appointments to align schedules with your business priorities. By dynamically adjusting multiday work alongside shorter appointments, the engine closes schedule gaps and reduces disruptions. Previously, the engine scheduled each appointment independently and locked multiday assignments after initial placement, limiting overall schedule quality.
- **[Expand Coverage to Include Complex Work in Rule Violation Analytics (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_rva_complex_work.htm&release=264.0.0&type=5)**  
    To better track inefficiencies across your field service operations, Rule Violation Analytics now also shows violations for complex work. For example, if an installation appointment is scheduled before its required site prep appointment finishes, Rule Violation Analytics flags the sequence violation.