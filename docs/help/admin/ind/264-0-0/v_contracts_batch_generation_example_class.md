---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 818dfaf1a1cffdb25f202f102d644f1db84ead21d81cea1de8793893d87f1b17
title: Batch Generation Example Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_batch_generation_example_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_batch_generation_example_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4559a4b18888f475cc2865f60df643e4e31ad1b958f18ee4284bbbfd71496608
description: This Apex code illustrates a basic implementation of the methods required to support the batch generation of contracts with a large number of line items (more than 100).
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Batch Generation Example Class

This Apex code illustrates a basic implementation of the methods required to support the batch generation of contracts with a large number of line items (more than 100).

For details about batch generation, see [Contract Generation in Batch Mode](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_generation_in_batch_mode.htm&release=264.0.0&type=5 "Contract generation can handle up to approximately 100 line items with good performance. To create documents with more than 100 line items, generate the contract in batch mode. Batch mode is available for object- or JSON-based Vlocity Web Templates, provided a Custom Section is used to fetch and format lines. This topic tells you how to create the custom Apex class and template required for batch generation, and how to batch-generate topics.").

```
global class SampleContractDocumentGenerationBatch extends DocTemplateMappingAbstractClass
{
  private Double lastIndex = 0;
  private String lastLineNumber = '0000';
  private static final String  firstRow = '<table  repeatHeader="true"><tr ><td><strong><viawrapper>ItemName</viawrapper></strong></td><td><strong><viawrapper>Quantity</viawrapper></strong></td>'+
  +'<td><strong><viawrapper>MRC</viawrapper></strong></td><td><strong><viawrapper>NRC</viawrapper></strong></td></tr>';
  private static final String  tableRow = '<tr ><td><viawrapper>{Name}</viawrapper></td><td><viawrapper>{Quantity}</viawrapper></td>'+
  +'<td><viawrapper>{MRC}</viawrapper></td><td><viawrapper> {NRC}</viawrapper></td></tr>';
  private static final String tableEndTag = '</table>';
  private static  Integer size = 200;
  private static  Integer Totalsize = 0;
  private static Integer globalCliCounter = 0;
  private Map<Id,String> IdtoItemProcessedMap = new Map<Id,String>();
  /*****************************************************************************************
    This method generates the HTML table content required for each section.
    The repeatingMapList holds the HTML content for each line item.
    The tableEndTag must be added after the last line item.
  ******************************************************************************************/
  public override List<Object> getNextSet(String sectionName)
    {
      String ADDEDTOTABLE = 'AddedtoTable';
      List<Object> repeatingMapList = new List<Object>();
      System.debug('ContractID::' +objectId);
      //globalCliCounter is used track the lineitem count that are processed.
      if(paginationOptionsMap.containsKey('globalCliCounter')){
        globalCliCounter = (Integer)paginationOptionsMap.get('globalCliCounter');
      }
      //IdtoItemProcessedMap contains the items that are processed in firt batch
      if(paginationOptionsMap.containsKey('IdtoItemProcessedMap')){
        IdtoItemProcessedMap = (Map<Id,String>)paginationOptionsMap.get('IdtoItemProcessedMap');
      }
      List<ContractLineItem__c> cliList = new List<ContractLineItem__c>();
      //Get Total Line Item Count
      for (AggregateResult countResults
          : [Select Count(id) from ContractLineItem__c where ContractId__c = :objectId] ){
        Totalsize = integer.valueof(countResults.get('expr0'));
      }
      //IMPT:: Use paginationOptionsMap to access variables across each batch runs
      //Get the List of first Size * Line Items
      if(paginationOptionsMap.get('lastRecord') == null) {
        for (ContractLineItem__c cli : [Select Id,Name,Product2Id__r.Name,LineNumber__c,
            Quantity__c, OneTimeTotal__c,
            OneTimeCharge__c ,RecurringTotal__c
            from ContractLineItem__c
            where ContractId__c =: objectId
        Order by LineNumber__c limit :size]){
          cliList.add(cli);
        }
        paginationOptionsMap.put('firstrow',true);
      }
      // Get the List of Lineitems to be processed for next Consecutive Batch runs
      else if (paginationOptionsMap.get('lastRecord') != null &&
              String.valueOf(paginationOptionsMap.get('lastSectionName')) == sectionName)
      {
        //LastIndex is used for setting the section Sequence
        lastIndex = globalCliCounter;
        integer countLine = 0;
        Set<Id> CliIdToQuerySet = IdtoItemProcessedMap.keyset();
        for (ContractLineItem__c cli : [Select Id,Name,Product2Id__r.Name,LineNumber__c,
            Quantity__c, OneTimeTotal__c,
            OneTimeCharge__c ,RecurringTotal__c
            from ContractLineItem__c
            where  ContractId__c =: objectId AND Id NOT IN :CliIdToQuerySet
        Order by Id ]){
          if(countLine < size) {
            cliList.add(cli);
            countLine++;
          } else if(countLine > size){
            break;
          }
        }
        System.debug('LintemCount To Iterate::::'+countLine);
      }
      paginationOptionsMap.put('lastSectionName',sectionName);
      Boolean breakLoop = false;
      if(cliList != null && !cliList.isEmpty() && cliList.size() > 0) {
        //Iterate over the the LinItems to Construct the SectionHTML Content
        for (Integer i = 0; i < cliList.size(); i++)
          {
            //String qty = String.valueOf(i);
            Id Id = cliList[i].Id;
            String MRC = '$' + cliList[i].RecurringTotal__c;
            String NRC = '$' + cliList[i].OneTimeTotal__c;
            String LineNumber = cliList[i].LineNumber__c;
            String Name = cliList[i].Name;
            System.debug('LineNumber::::' + LineNumber);
            list<string> sl = new list<string>();
            sl = LineNumber.split('0');
            String qty =  String.Valueof(cliList[i].Quantity__c);
            globalCliCounter++;
            String html = '';
            // Set Required floags for first Iteration
            if (i == 0 && paginationOptionsMap.get('firstrow') == true)
            {
              html = firstRow;
              html = html + tableRow.replace('{Name}', Name);
              html = html.replace('{Quantity}', qty);
              html = html.replace('{MRC}', MRC);
              html = html.replace('{NRC}', NRC);
              paginationOptionsMap.put('firstrow', false);
              IdtoItemProcessedMap.put(Id, ADDEDTOTABLE);
            }
            else if (  globalCliCounter < Totalsize && paginationOptionsMap.get('firstrow') == false )
            {
              html = tableRow.replace('{Name}', Name);
              html = html.replace('{Quantity}', qty);
              html = html.replace('{MRC}', MRC);
              html = html.replace('{NRC}', NRC);
              IdtoItemProcessedMap.put(Id,ADDEDTOTABLE);
            }
            //Set Required flags for the last iteration.
            else if ( globalCliCounter == Totalsize )
            {
              html = tableRow.replace('{Name}', Name);
              html = html.replace('{Quantity}', qty);
              html = html.replace('{MRC}', MRC);
              html = html.replace('{NRC}', NRC);
              html = html + tableEndTag;
              IdtoItemProcessedMap.put(Id,ADDEDTOTABLE);
              breakLoop = true;
            }
            paginationOptionsMap.put('lastRecord', LineNumber);
            paginationOptionsMap.put('lastCli', cliList[i]);
            repeatingMapList.add(html);
            if(breakLoop == true){
              paginationOptionsMap.remove('globalCliCounter');
              paginationOptionsMap.remove('IdtoItemProcessedMap');
              IdtoItemProcessedMap.clear();
              paginationOptionsMap.remove('lastRecord');
              paginationOptionsMap.remove('lastCli');
              Totalsize = 0;
              globalCliCounter = 0;
              System.debug('Inside BreakLoop::');
              break;
            }
          }
        System.debug('globalCliCounter::::' + globalCliCounter);
        paginationOptionsMap.put('IdtoItemProcessedMap', IdtoItemProcessedMap );
        paginationOptionsMap.put('globalCliCounter', globalCliCounter );
      }
      return repeatingMapList;
    }
  /*****************************************************************************************
    Returns true if processing required
  ******************************************************************************************/
  public override Boolean hasNextSet(String sectionName)
    {
      Integer lastIndex = 0;
      for (AggregateResult countResults
          : [Select Count(id) from ContractLineItem__c where ContractId__c =: objectId] ){
        Totalsize = integer.valueof(countResults.get('expr0'));
      }
      if (paginationOptionsMap.get('globalCliCounter') != null &&
              String.valueOf(paginationOptionsMap.get('lastSectionName')) == sectionName)
      {
        globalCliCounter = Integer.valueOf(paginationOptionsMap.get('globalCliCounter'));
      }
      Id objId = objectId;
      System.debug('hasNext_gloablCliCounter::' + globalCliCounter);
      System.debug('hasNext_TotalSize::' + Totalsize);
      return (globalCliCounter ) <  Totalsize;
    }
  /*****************************************************************************************
    Returns the section sequence
  ******************************************************************************************/
  public override Integer getStartIndex()
    {
      double sequence = 0.0;
      String sectionName = (String)paginationOptionsMap.get('lastSectionName');
      For(DocumentTemplateSection__c dts: [SELECT Sequence__c, Level__c, Id, Name
          FROM DocumentTemplateSection__c
          WHERE DocumentTemplateId__c=:templateId AND Name =: sectionName
      ORDER BY Sequence__c, Level__c]){
        System.debug('Sequence::' + dts.Sequence__c);
        sequence =  dts.Sequence__c;
      }
      lastIndex = paginationOptionsMap.ContainsKey('sequence')? (Double)paginationOptionsMap.get('sequence'):lastIndex;
      lastIndex = lastIndex > 0? lastIndex - sequence +1: lastindex;
      return lastIndex.intValue() ;
    }
  /*****************************************************************************************
    Returns the number of line items
  ******************************************************************************************/
  public override Integer getBatchDataCount(String sectionName)
    {
      for (AggregateResult countResults
          : [Select Count(id) from ContractLineItem__c where ContractId__c = : objectId] ){
        Totalsize = integer.valueof(countResults.get('expr0'));
      }
      System.debug('TotalLineCount:::' + Totalsize);
      return Totalsize;
    }
}
```