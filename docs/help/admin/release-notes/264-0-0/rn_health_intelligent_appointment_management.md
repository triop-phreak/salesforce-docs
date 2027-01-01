---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c10e4820f5df69677cfa3f86bed0b0285f3c03a4f1a0270f3f6c0750a84316b
title: Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_intelligent_appointment_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_intelligent_appointment_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9844a81a3f95a008667b4384817c36355d0f6ef69aef646683aaff033d69a8e6
description: Track how autonomous agents consume your appointment management APIs. Reduce no-shows with HIPAA-compliant, personalized email and text reminders that guide patients through scheduling, waitlists, and completed visits.
products:
  - Cross Cloud
release: "264"
---
# Intelligent Appointment Management

Track how autonomous agents consume your appointment management APIs. Reduce no-shows with HIPAA-compliant, personalized email and text reminders that guide patients through scheduling, waitlists, and completed visits.

- **[Set Up Appointment Scheduling from Your AI Coding Assistant](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_iam_setup_assistant.htm&release=264.0.0&type=5)**  
    Configure Health Intelligent Appointment Management without hand-configuring every scheduling object by using a conversational setup assistant in your AI coding assistant. The setup flow verifies Person Accounts and provider data, turns on Data Pipelines and Provider Search, connects Salesforce Scheduler through a Named Credential, and sets up service territories, resources, users, appointment modes, work types, statuses, and the Healthcare Appointment Scheduler console component.
- **[Track Appointment API Usage with Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_appointment_management_digital_wallet.htm&release=264.0.0&type=5)**  
    See how autonomous agents consume your Intelligent Appointment Management APIs. When an Agentforce agent books, cancels, updates, or searches for appointments, slots, or resources through Connect REST APIs, Digital Wallet meters the usage as part of the Flex Credits card. Track your agent API consumption in your Digital Wallet dashboards, where the system aggregates usage by type. Metering runs in the background with no impact on API performance or reliability and excludes patient data from usage events. Digital Wallet meters only autonomous agents (Einstein Service Agent users) and excludes standard user calls.
- **[Reduce No-Shows with Automated Patient Journeys](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_referral_management_marketing_journeys.htm&release=264.0.0&type=5)**  
    Reach patients at the right moment in their care journey. With Marketing Journeys, you can send HIPAA-compliant, personalized email and text reminders across the full appointment lifecycle, from scheduling and waitlists to completed visits. Personalized, well-timed outreach keeps patients engaged, so you fill more appointments, recover open slots, and protect revenue.