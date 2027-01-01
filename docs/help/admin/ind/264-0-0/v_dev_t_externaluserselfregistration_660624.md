---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 687b9d6fcf5628a8bc9b8cd4e740ed043762d8d1e44e7d4277624b552d39a817
title: ExternalUserSelfRegistration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_externaluserselfregistration_660624.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_externaluserselfregistration_660624.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 057976b564d186192d1137df373c6e6708eb52f620fd56fdbf0ef273ad058e33
description: "Facilitates creating a new external user using OmniScript. This implementation calls Site.CreateExternalUser with information passed in. It is then called within OmniScript through a remote action. The user ID, account ID, and contact ID are created and written to the output map. This information can be used in later steps. There are two optional remote options:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ExternalUserSelfRegistration

Facilitates creating a new external user using OmniScript. This implementation calls Site.CreateExternalUser with information passed in. It is then called within OmniScript through a remote action. The user ID, account ID, and contact ID are created and written to the output map. This information can be used in later steps. There are two optional remote options:

- `profileId` creates a user of a different profile than the default set up in the community.
- `sendEmaildetermines` if a confirmation email is sent to the new user.

**Interface**

VlocityOpenInterface

**Sample Code**

```
global with sharing class ExternalUserSelfRegistration implements VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options) {
      Boolean success = true;
      try{
         if(methodName == 'selfReg') {
            registerUser(inputMap, outMap, options);
      }
      }catch(Exception e){
         logger.err(e);
         success=false;
      }
      return success;
      }
      public static void registerUser(Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options)
      {
         Logger.dbg('user input '+inputMap);
         String email = (String)inputMap.get('email');
         String firstName = (String)inputMap.get('firstName');
         String lastName = (String)inputMap.get('lastName');
         String communityNickname = (String)inputMap.get('nickName');
         String password = (String)inputMap.get('password');
         String userName = email;
         //optional settings
         String profileId = String.isNotBlank((String)options.get('profileId'))?(String)options.get('profileId'):null;//this is optinal, when it is null, it will create user with default profile set in community
         String accountId = String.isNotBlank((String)options.get('accountId'))?(String)options.get('accountId'):null;//this is optional, when it is null, it will create person account
         Boolean sendEmail = false;
         if ((Boolean)options.get('sendEmail') == true)
         {
            sendEmail =true;
         }
         Logger.dbg('register user options: ' + options);
      User u = new User();
         u.Username = userName;
         u.Email = email;
         u.FirstName = firstName;
         u.LastName = lastName;
         u.CommunityNickname = communityNickname;
         u.ProfileId = profileId;
         String userId = null;
         try{
            userId = Site.createExternalUser(u, accountId, password, sendEmail);
            outMap.put('selfRegUserId', userId);
         }
         catch(Site.ExternalUserCreateException e){
            logger.err('Failed to create portal user with exception ' + e.getMessage());
            //outMap.put('externalUserCreateExceptionList', e.getDisplayMessages());
            if(e.getMessage().containsIgnoreCase('User already exists') )
            {
            Boolean isResetPwd = Site.forgotPassword(userName);
            if(isResetPwd)
               {
                  outMap.put('vlcExternalUserCreateException', e.getMessage()+ ' Please check your email to reset your password.');
               }
               else
               {
                  outMap.put('vlcExternalUserCreateException', e.getMessage());
               }
               }
               else
               {
                  outMap.put('vlcExternalUserCreateException', e.getMessage());
               }
            }
            if(userId != null)
            {
               User selfRegUser = [SELECT Id, AccountId, ContactId From User Where Id = :userId];
               outMap.put('selfRegPerAccntId', selfRegUser.AccountId);
               outMap.put('selfRegConId', selfRegUser.ContactId);
            }
         }
}
```

**Related Implementations**

None