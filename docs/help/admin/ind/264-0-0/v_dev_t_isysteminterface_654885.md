---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a528245073a0c6ac09ad43a92f8ce9ac88435e05615c35e841733743784de89e
title: ISystemInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_isysteminterface_654885.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_isysteminterface_654885.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed1c88547b33e5808b25b25c69ad08ae6f1ea757a5af17784628205fdc7e4ded
description: ISystemInterface is an interface for Apex implementations between Order Management and external systems.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ISystemInterface

ISystemInterface is an interface for Apex implementations between Order Management and external systems.

**Type**

Strongly typed

**Triggered When**

Executing a callout orchestration item triggers ISystemInterface.

**Called In**

The Vlocity XOM Orchestrator calls ISystemInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45780e74">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45780e80">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">System.HttpRequest createHttpRequest(String url, String path, String requestPayload)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900712968"><a name="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900712968"><!-- --></a><code class="nolang">void endBatch(String url, String path)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900734062"><a name="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900734062"><!-- --></a><code class="nolang">void executeItem(String url, String path, vlocity_cmt__OrchestrationItem__c item)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900744808"><a name="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900744808"><!-- --></a><code class="nolang">String generatePayload(vlocity_cmt__OrchestrationItem__c item, vlocity_cmt.XOMOrderDomainObject orderObj)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900754264"><a name="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900754264"><!-- --></a><code class="nolang">void processResponse(String url, String path, System.HttpResponse res)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d45780e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900764612"><a name="v_dev_t_isysteminterface_654885__uuid-797911a3-5b09-656c-e7f2-c90638ffff93_programlisting-idm263115900764612"><!-- --></a><code class="nolang">void startBatch(String url, String path)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultSystemInterface implementation generates JSON in the appropriate Vlocity format and submits the request to a specified HTTP(s) endpoint.

**Other Implementations**

None

**Input Parameters**

url

Required

Type: String

Base URL for the interface

path

Required

Type: String

Path for the interface

item

Required

Type: String

Orchestration item to execute

**Output Parameters**

None

**Sample Implementation**

```
global virtual class SampleSystemInterface extends vlocity_cmt.DefaultSystemInterface {
   global override String generatePayload(vlocity_cmt__OrchestrationItem__c item, vlocity_cmt.XOMOrderDomainObject orderObj) {
      return generateJson (orderObj);
   }
   private String generateJson (vlocity_cmt.XOMOrderDomainObject order)
   {
      System.debug ('Generate JSON for '+order);
      JSONGenerator gen=JSON.createGenerator(true);
      gen.writeStartObject();
      gen.writeStringField ('source', 'Sample System Interface');
      gen.writeIdField('order_id', order.getId());
      gen.writeIdField('account_id', order.getAccountId());
      gen.writeFieldName('order_items');
      gen.writeStartArray();
      if (order.getChildren() != null)
      {
         for (vlocity_cmt.XOMOrderItemDomainObject oi: order.getChildren())
         {
            writeOrderItem(gen, oi);
         }
      }
      gen.writeEndArray();
      gen.writeEndObject();
      return gen.getAsString();
   }
   private void writeOrderItem(JSONGenerator gen, vlocity_cmt.XOMOrderItemDomainObject obj)
   {
      // We will fix it in upcoming patches. API to get list of all attributes is not globally exposed
      Id oiId = obj.getId();
      String jsonAttr;
      if (oiId.getSobjectType() == OrderItem.sObjectType)
      {
         OrderItem oi = [select vlocity_cmt__JSONAttribute__c from OrderItem where id = :oiId][0];
         jsonAttr = oi.vlocity_cmt__JSONAttribute__c;
      }
      else
      {
         vlocity_cmt__FulfilmentRequestLine__c oi = [select vlocity_cmt__JSONAttribute__c from vlocity_cmt__FulfilmentRequestLine__c where id = :oiId];
         jsonAttr = oi.vlocity_cmt__JSONAttribute__c;
      }
      gen.writeStartObject();
      gen.writeIdField('order_item_id', obj.getId());
      gen.writeStringField('action', obj.getAction());
      gen.writeFieldName('specified_by');
      gen.writeStartObject();
      vlocity_cmt.XOMSpecificationDomainObject spec=obj.getSpecification();
      gen.writeStringField('specification_id', spec.getId());
      gen.writeStringField('specification_name', spec.getName());
      gen.writeEndObject();
      gen.writeFieldName('described_by');
      gen.writeStartArray();
      Map<String, String> attrCode2names = new Map<String, String> ();
      if (jsonAttr != null)
      {
         Map<String, Object> jsonMap = (Map<String, Object>)JSON.deserializeUntyped(jsonAttr);
         for (Object cat: jsonMap.values()) {
            List<Object> attrs = (List<Object>)cat;
            for (Object attr: attrs) {
               Map<String, Object> recs = (Map<String, Object>)attr;
               String attrCode = (String)recs.get('attributeuniquecode__c');
               String name = (String)recs.get('Name');
               if (name == null) {
                  name = attrCode;
               }
               if (attrCode != null)
               {
                  attrCode2names.put(attrCode, name);
               }
            }
         }
         for (String attrCode: attrCode2names.keySet())
         {
            vlocity_cmt.XOMAttributeValueRT av = obj.getAttributeValue(attrCode);
            String name = attrCode2names.get(attrCode);
            gen.writeStartObject();
            gen.writeStringField('characteristic', name);
            gen.writeStringField('code', attrCode);
            gen.writeStringField('value', av.getValue());
            gen.writeEndObject();
         }
      }
      gen.writeEndArray();
      if (obj.getChildren() != null && obj.getChildren().size() > 0)
      {
         gen.writeFieldName('order_items');
         gen.writeStartArray();
         for (vlocity_cmt.XOMOrderItemDomainObject c: obj.getChildren())
         {
            writeOrderItem(gen, c);
         }
         gen.writeEndArray();
         }
         gen.writeEndObject();
      }
}
```