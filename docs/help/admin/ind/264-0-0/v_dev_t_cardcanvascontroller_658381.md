---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c47d7f55f756947a464bb3af29b48fe9e1a5257e004b9412cdaf8b79016bd08
title: CardCanvasController
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cardcanvascontroller_658381.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cardcanvascontroller_658381.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4210ed7f7af9cd8e1e311b1b2d9b725eda4b62002a2b0b9fc174fd7fb94092
description: The CardCanvasController implementation provides the Vlocity Cards framework and applications leveraging it with all of the methods required to perform any necessary operations within the Vlocity application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CardCanvasController

The CardCanvasController implementation provides the Vlocity Cards framework and applications leveraging it with all of the methods required to perform any necessary operations within the Vlocity application.

**Interface**

VlocityOpenInterface2VlocityOpenInterface2

**Sample Code**

```
global with sharing class CardCanvasController implements VlocityOpenInterface2 {
   global String records {get;set;} // obsoleted
   global String nsPrefix {get; private set;}
   global String sfInstanceUrl {get; private set;}
   global String currentInstanceUrlWithPath {get; private set;}
   global String nsPrefixDotNotation {get; private set;}
   global String loggedUser {get; private set;}
   private List<User> users;
   global CardCanvasController(ApexPages.StandardController stdController) {
      //don't do anything for now
   }
   global CardCanvasController(Object stdController) {
      //don't do anything for now
   }
   global CardCanvasController() {
      nsPrefix = ApplicationUtilities.getNameSpacePrefix();
      sfInstanceUrl = ApexPages.currentPage() != NULL ? 'https://' + ApexPages.currentPage().getHeaders().get('X-Salesforce-Forwarded-To') : '';
      String currentRequestUrl = System.URL.getCurrentRequestUrl().toExternalForm();
      Integer posOfApexPath = currentRequestUrl.indexOf('/apex');
      currentInstanceUrlWithPath = (posOfApexPath > -1)?currentRequestUrl.substring(0,posOfApexPath):currentRequestUrl;
      nsPrefixDotNotation = ApplicationUtilities.getNameSpaceDotNotation();
      users = [SELECT Id, username,AccountId,ContactId,FirstName,LastName,UserType,ProfileId,User.Profile.Name FROM User WHERE Id = :UserInfo.getUserId()];
      if ( users.size()>0 ) {
         loggedUser = JSON.serialize(users[0]);
      } else {
         loggedUser = null;
      }
   }
   public Object invokeMethod(String methodName,Map<String,Object> inputs, Map<String,Object> output, Map<String,Object> options) {
      Boolean success = true;
      try{
         if(methodName == 'getCustomSettings')
         {
            Object obj =  CardCanvasController.getCustomSettings(((String)inputs.get('customSettingsName')));
            output.put('result',obj);
         } else {
            success = false;
         }
      }catch(Exception e){
         System.debug(LoggingLevel.ERROR,'Error invoke method: ' + methodName + ' with error: '+ e);
         success = false;
      }
      return success;
   }
   global PageReference checkAuth(){
      if (users != null && users.size()>0 && users[0].UserType == 'Guest') {
         return new PageReference('/login');
      } else {
         return null;
      }
   }
   global PageReference newUrl
   {
      get{
         return Page.CardDesignerNew;
      }
   }
   global PageReference homeUrl
   {
      get{
         return Page.CardHome;
      }
   }
   global Boolean isLanguageRTL {
      get
      {
         return ApplicationUtilities.isLanguageRTL();
      }
      set;
   }
   @RemoteAction
   global static UserProfile getUserProfile() {
      User u = [Select Id, Name, LanguageLocaleKey, LocaleSidKey, TimeZoneSidKey, UserType, UserRole.Name, ProfileId, Profile.Name, AccountId, ContactId from User where Id = :userInfo.getUserId()];
      String anlocale = u.LocaleSidKey.toLowerCase();
      anlocale = anlocale.replace('_','-');
      UserProfile userp = new UserProfile(u.Id, u.LocaleSidKey, anlocale, userInfo.getDefaultCurrency() , u.LanguageLocaleKey, u.TimeZoneSidKey, u.Name, u.UserType, u.UserRole.Name, u.Profile.Name, u.Profile.Id, u.AccountId, u.ContactId);
      return userp;
   }
   @RemoteAction
   global static String getDataViaDynamicSoql(String soqlStmt) {
      List<sObject> sobjList = ApplicationUtilities.query(soqlStmt);
      return JSON.serialize(sobjList);
   }
   /**
   * Wraps around our SOQL query with checking FLS and Custom Settings check
   * @param  soqlStmt [description]
   * @return          [description]
   */
   @RemoteAction
   global static String getDatasourceQuery(String soqlStmt) {
      //checking org wide, profile and user custom settings
      for(CardFrameworkConfiguration__c configuration :
         (List<CardFrameworkConfiguration__c>)ApplicationUtilities.getCustomSettings(ApplicationUtilities.getNameSpacePrefix()+'CardFrameworkConfiguration__c')){
         //return null for disabled Data source
         if(configuration.Disable_Datasource_Query__c){
            NoAccessException e = new NoAccessException();
            e.setMessage('SOQL is disabled for Cards');
            throw e;
         }
      }
      //check FLS here
      return CardCanvasController.getDataViaDynamicSoql(soqlStmt);
   }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This example has been truncated. To see more, go to the Apex classes in your org and click CardCanvasController.

**Related Implementations**

None