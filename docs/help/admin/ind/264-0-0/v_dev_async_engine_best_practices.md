---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42eb869d825a8cdca39bf2a925e3f3aa22cc9fa0e9f0ca1bb0b59ef37854769c
title: Best Practices for the Async Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98374a92b10415ccce1c517fcfe2972945c11ccc7c86ecf48cf8fd9363669167
description: Return user-friendly message to display to an end-user and technical message to debug - Make sure your custom process return messages that can be shown to end-users (normally business error messages) and technical messages with the stack trace to help with debugging. If you don’t catch the error the Async Engine will and will log it.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Best Practices for the Async Engine

Return user-friendly message to display to an end-user and technical message to debug - Make sure your custom process return messages that can be shown to end-users (normally business error messages) and technical messages with the stack trace to help with debugging. If you don’t catch the error the Async Engine will and will log it.

- Design a solution that works first and then scale - Implement a solution (VIP or Apex) that performs the process you require well for 1 or a few items and assume the payload format is what’s defined in ExecuteProcess. After that is done, tested, and working effectively, then use the Async Engine to scale to execute several items. This way you can have a sync API used when only 1 or a few items must be processed or an async API to process several items. The same code running sync or async depending on the use case (but remember that sync transaction has lower governor limits).
- Maximize how many items can be processed in one ExecuteProcess - Use bulk to process as many items as possible as there’s a limit on how many Async Apex processes can execute in 24 hours and to reduce execution time.
- Take advantage of the additionalData to get all the common data required - Avoid performing the same query or process multiple times. Get the data required once in a StartProcess or FinishProcess and pass it to the ExecuteProcess.
- ItemsToProcessList can have different items - The ExecuteProcess doesn’t need to execute the same code/process for each item in the list. Since the ItemsToProcessList can have any payload then you can design a solution where what needs to be executed is configured in the item itself.
- Trial (test run) before processing large volumes of data - Call the Async Process with only a few items (1–3 items) to confirm there were no mistakes or issues (technical or business issues). Then, if execution is successful call the Async Process for a large volume of data.
    
    - Even in a front-end/UI with a user make sure your process test/trial a run first. So, if the user select 1,000 items to update then first call the Async Process in 3 items to test that there are no errors (and show/explain this in the UI for the user). If there are errors then the user can fix them before running the process in 1,000 items.