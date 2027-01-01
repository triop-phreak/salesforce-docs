---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbbbca9152a425db83a877cf83b20a92e5b20ed6f4bf5a0ac9e9b630cf1e29bb
title: Run Your Batch Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_execute_your_batch_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_execute_your_batch_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c019df6ef6b370ac9f21b520b264ef800228bd6a1170fa0692d6959532977643
description: After you schedule a batch process, you can run it.
products:
  - Consumer Goods
release: "264"
---
# Run Your Batch Processes

After you schedule a batch process, you can run it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

The batch process runs only if:

- Last Run is empty, and any weekday and hour is configured for it.
- Last Run isn’t empty, and there was no execution for the active weekday and hour after the Last Run.

1. Open **Developer Console**.
2. Select Debug/Open Execute Anonymous Window.
3. Run this script.
    
    Scheduler s = new Scheduler();
    
    s.execute(null);
4. Verify whether the script is run successfully.
5. On the developer console, a log opens. Check the Debug Only log filter to verify whether any errors were logged.