---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcb7e0fc47fce63f4961d326dac9cdc9806ed10df168f3cbccad57c206e1830d
title: OpptyScheduleInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_opptyscheduleinterface_655712.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_opptyscheduleinterface_655712.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12dd75daab990599a9b06bdb65a465502ca8ecaa25ba29717a45b1931a19ceb6
description: Calculate and populate all schedule rows for the line items in an opportunity—the Opportunity Line Item Schedule objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OpptyScheduleInterface

Calculate and populate all schedule rows for the line items in an opportunity—the Opportunity Line Item Schedule objects.

**Type**

Strongly typed

**Triggered When**

Clicking the **Create Schedule** button on the Opportunity detail page triggers the OpptyScheduleInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115948e49">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115948e54">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d115948e49 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d115948e54 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;OpportunityLineItemSchedule&gt; createSchedule(Id opptyId)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultOpptyScheduleImplementationDefaultOpptyScheduleImplementation populates the OpportunityLineItemSchedule table based on the Opportunity header. It creates the number of rows specified in the `Opportunity.NumberOfContractedMonths`. It gets all line items and creates a schedule for each based on `NumberOfContractedMonths__c`. The default puts nonrecurring charge (NRC) + monthly recurring charge (MRC) in the first month and only the MRC in the other months.

**Other Implementations**

None

**Input Parameters**

OpptyId

Required

Type: Id

The Opportunity ID

**Output Parameters**

OpportunityLineItemSchedule

Type: List<OpportunityLineItemSchedule>

Calculates and populates all schedule rows for the line items in the Opportunity

**Sample Implementation**

```
global with sharing class DefaultOpptyScheduleImplementation implements GlobalInterfaces.OpptyScheduleInterface
{
   global List<OpportunityLineItemSchedule> createSchedule(Id opptyId)
   {
      List<OpportunityLineItemSchedule> listSched = new  List<OpportunityLineItemSchedule>();
      List<OpportunityLineItem> listProd = new  List<OpportunityLineItem>();
      Opportunity oppty = [SELECT
         NumberOfContractedMonths__c,
         CloseDate
      FROM
         Opportunity
      WHERE
         Id = : opptyId
      LIMIT 1];
      decimal numMonths = oppty.NumberOfContractedMonths__c;
      system.debug(':::numMonths: ' + string.valueOf(numMonths));
      //Date closeDate = oppty.CloseDate;
      listProd = [SELECT
         Id,
         OneTimeTotal_c,
         RecurringTotal_c,
         Opportunity.Name
      FROM
         OpportunityLineItem
      WHERE
         OpportunityId = : opptyId];
      system.debug(':::listProd.size: ' + string.valueOf(listProd.size()));
      for(OpportunityLineItem item: listProd)
      {
         Date schedDate = oppty.CloseDate;
         for(integer x = 0; x < (Integer)numMonths; x++)
         {
            OpportunityLineItemSchedule sched = new  OpportunityLineItemSchedule();
            /* need to make sure that neither OneTimeTotal or Recurring Total are null
            */
            decimal recurTotal = item.RecurringTotal__c;
            decimal oneTimeTotal = item.OneTimeTotal__c;
            recurTotal = (recurTotal != null) ? recurTotal : 0;
            oneTimeTotal = (oneTimeTotal != null) ? oneTimeTotal : 0;
            sched.Type = 'Revenue';
            sched.OpportunityLineItemId = item.Id;
            if(x == 0)
            {
               sched.Revenue = recurTotal + oneTimeTotal;
               sched.ScheduleDate = oppty.CloseDate;
            }
            else
            {
               sched.Revenue = recurTotal;
               sched.ScheduleDate = schedDate;
            }
            schedDate = schedDate.addMonths(1);
            listSched.add(sched);
         }
      }
      return listSched;
   }
   global class InvalidImplementationException extends Exception
   {
   }
}
```