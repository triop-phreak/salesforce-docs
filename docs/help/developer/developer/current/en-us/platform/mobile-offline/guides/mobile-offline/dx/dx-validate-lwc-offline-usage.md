---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f0f582c0aa5fc2745fda785c1fa5e5966e8612fcb7b207ad81a80c84d470afe
title: Validate Components During Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-validate-lwc-offline-usage.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a3e4abfcc5f97bf7d7f0605211184fd18e7c2c5c42f6c53fe6ef21d80c280a9
products:
  - Mobile App
---

# Validate Components During Development

To ensure your components can be used in offline environments, watch for and act on the recommendations of the static analyzer.

As you develop your Lightning web components, validation indicators, displayed as colored squiggly lines, appear under code to highlight that it violates a validation rule. Red lines indicate an error, and yellow lines indicate a warning.

![Offline LWC validation error in VS Code](https://developer.salesforce.com/media/mobile-offline/dx_validate_vscode_validation_error.png)

To fix an issue, hover over the problematic code. A pop-up appears near the code, describing what the problem is and how to fix it.

![Offline LWC validation error in VS Code. Advice is displayed when you hover over the validation error.](https://developer.salesforce.com/media/mobile-offline/dx_validate_vscode_validation_error_advice.png)

- You’ll see a description of the issue, along with the linting package that found the issue.
- Click **View Problem** to highlight the code causing the issue, with a box underneath describing the issue and what linting package found the issue.
- Click **Quick Fix** to show a dropdown of options of how to fix the issue. Then, select an option from the menu to automatically perform that fix.
