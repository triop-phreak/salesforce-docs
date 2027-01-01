---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ede6b1e8173b8175bbb2b34ccba3667cfde3ba2f69749699ce799eb07d056ac6
title: Facade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_parent_conref.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_parent_conref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d91fd40943d93410cd0ae1ce105d228323654bbdd229e4064e3ed5ca9444714
description: The facade acts as an interface between the proxies and the application.
products:
  - Consumer Goods
release: "264"
---
# Facade

The facade acts as an interface between the proxies and the application.

- **[addCustomDataSource(objectClassName, dataSource)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_addcustomdatasource.htm&release=264.0.0&type=5)**  
    Define a custom data source at runtime. Custom data sources are used when the normal data source mechanism can’t be applied. In the current framework, the data source name is derived from the business object name that uses this data source. Another use case could be that in certain situations, a data source that differs from the default data source configured for the business object must be used.
- **[checkNetworkCredentialsAsync(userName, password)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_checknetworkcredentialsasync.htm&release=264.0.0&type=5)**  
    _Facade.checkNetworkCredentialsAsync()_ is one of the KeyChain API methods for providing a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication.
- **[clear(\[groupId\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_clear.htm&release=264.0.0&type=5)**  
    This function removes all timers from the TM without any further action (for example, Message box, app context modifications or callbacks). If the parameter defined is group ID, then the timers with the specified group ID are removed.
- **[commitTransaction()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_committransaction.htm&release=264.0.0&type=5)**  
    Run the SQL statement buffer maintained by the Facade in a single transaction.
- **[copyAttachmentAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_copyattachmentasync.htm&release=264.0.0&type=5)**  
    This Framework function is used to copy the file and the related thumbnails.
- **[createCallbackTimer(timerId, autoDestroy, \[duration\[, message\[, appContextValues\]\]\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_createcallbacktimer.htm&release=264.0.0&type=5)**  
    A timer with callback can be created in a logic action by calling TimerManager.createCallbackTimer() with the following parameters:
- **[createShortCallbackTimer(timerId, autoDestroy, \[duration\[, message\[, appContextValues\]\]\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_createshortcallbacktimer.htm&release=264.0.0&type=5)**  
    A short timer with callback can be created in a logic action by calling TimerManager.createShortCallbackTimer() with the following parameters:
- **[createShortTimer(timerId, autoDestroy, \[duration\[, message\[, appContextValues\]\]\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_createshorttimer.htm&release=264.0.0&type=5)**  
    This function is used to create a short timer in the logic action based on the specified parameters.
- **[createTemporaryTable(name, columns, indices)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_createtemporarytable.htm&release=264.0.0&type=5)**  
    Facade.createTemporaryTable(name, columns, indices) allows creation of modeled tables to store data temporarily.
- **[createTimer(timerId, autoDestroy, \[duration\[, message\[, appContextValues\]\]\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_createtimer.htm&release=264.0.0&type=5)**  
    This function is used to create a timer in the logic action based on the specified parameters.
- **[deleteSessionStorage()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_delete_session_storage.htm&release=264.0.0&type=5)**  
    This function clears the session storage in the system.
- **[deleteAllCookies()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_deleteallcookies.htm&release=264.0.0&type=5)**  
    This function deletes all the cookies from the system by calling HTML APIs.
- **[ideleteFromTableAsync: function (tableName, whereCond)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_deletefromtableasync.htm&release=264.0.0&type=5)**  
    This function deletes the data from the specified table based on the defined conditions.
- **[destroyTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_destroytimer.htm&release=264.0.0&type=5)**  
    This function removes the timer from the TM without any further action (e.g Message box, app context modifications, or callbacks).
- **[executeSQL(dataSource, dataSourceMethod, jsonParams)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_executesql.htm&release=264.0.0&type=5)**  
    Run a custom non-select SQL statement.
- **[getAllTimers(\[groupId\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getalltimers.htm&release=264.0.0&type=5)**  
    The function returns an array of objects with functions defined in the Returns section.
- **[getBarCodeScannerDataAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getbarcodescannerdataasync.htm&release=264.0.0&type=5)**  
    Load the device's default camera and scan the barcode.
- **[getElapsedTime(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getelapsedtimer.htm&release=264.0.0&type=5)**  
    The function returns the elapsed time in minutes if the timer with the corresponding timer ID exists.-1 otherwise.
- **[getListAsync(objectClass, jsonQuery)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getlistasync.htm&release=264.0.0&type=5)**  
    Loads a list from the database. The result is a JSON object representation of the loaded list.
- **[getMergedListAsync(datasourceInfos, \[tableName, returnResult\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getmergedlistasync.htm&release=264.0.0&type=5)**  
    Merge engine helps to merge and join data from various database tables to create a single record. As this function may sometimes result in empty values in some records, default values are defined for such records.
- **[getNetworkConnectionStatus()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getnetworkconnectionstatus.htm&release=264.0.0&type=5)**  
    Get the current network status. This method can be called by customizers.
- **[getObjectAsync(objectClass, jsonQuery)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getobjectasync.htm&release=264.0.0&type=5)**  
    Load an object from the database. The result is a JSON object representation of the loaded object.
- **[getMergedListAsync(jsonQuery)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_facade_getmergedlistasyncjsonquery.htm&release=264.0.0&type=5)**  
    Used to load a list from the database by using the merge engine. The result is a JSON object representation of the loaded list.
- **[getPictureAsync({Object}cameraSettings, {String}source)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getpictureasync.htm&release=264.0.0&type=5)**  
    Loads the device's default camera and gets the image URI. It can also read images from the device image gallery.
- **[getPictureFromLibraryAsync({Object}cameraSettings)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getpicturefromlibraryasync.htm&release=264.0.0&type=5)**  
    This API calls the getPictureAsync API with the parameter `IMAGE_LIBRARY` to read images from the device image gallery.
- **[getSfOnDemandDataAvailabilityAsync(nftName, objectId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getsfondemanddataavailasync.htm&release=264.0.0&type=5)**  
    Gets information about the download status of a Named Fetch Tree (NFT).
- **[getShortElapsedTime(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getshortelapsedtime.htm&release=264.0.0&type=5)**  
    The function returns the elapsed time in seconds if a short timer with the corresponding timer ID exists.-1 otherwise.
- **[getTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_gettimer.htm&release=264.0.0&type=5)**  
    The function returns an object containing getter functions defined in the table under Returns section, if the timer with the corresponding timer ID exists.
- **[getTimerSnapshotLO(\[groupId\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_gettimersnapshotlo.htm&release=264.0.0&type=5)**  
    The function returns an LO.
- **[getUriSchemeAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_geturischemaasync.htm&release=264.0.0&type=5)**  
    To enable error free input of Consumer Goods Cloud application URL in the Deployment screen, that is the first screen, the user can click the URL from the link in the email attachment or any other source.
- **[hasTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_hastimer.htm&release=264.0.0&type=5)**  
    Here are the parameters and returns.
- **[insertQueryIntoAsync(tableName, selectFromDatasourceName, selectParamsJson)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_insertqueryintoasync.htm&release=264.0.0&type=5)**  
    This function inserts the result of SELECT statement executed on the specified data source, using the defined parameters, into the table name.
- **[isFilePendingForCompressionAsync(filePath)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_isfilependingforcompasync.htm&release=264.0.0&type=5)**  
    The Facade method `isFilePendingForCompressionAsync(filePath)` checks if the file is pending for compression or is compressed.
- **[isSfOnDemandDataAvailabilityAsync(nftName, objectId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_issfondemanddataavailasync.htm&release=264.0.0&type=5)**  
    Checks the download status of a Named Fetch Tree (NFT).
- **[Launch()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_launch.htm&release=264.0.0&type=5)**  
    Time Manager leverages Framework Timer APIs to manage multiple timers. All the timers that are created or changed are stored in the database on the device.
- **[loadJSONFileAsync(path)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_loadjsonfileasync.htm&release=264.0.0&type=5)**  
    Test plugins that load JSON files in the reference application. The method reads the file from the given path, parses it, and returns a correctly formed JSON object. `loadJSONFileAsync()` is a convenience method to work with JSON objects. It uses the standard Facade method `loadFileAsync(path)`.
- **[loadLookupsAsync(jsonParams)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_loadlookupsasync.htm&release=264.0.0&type=5)**  
    Load lookups. Lookups are read-only objects that contain limited information about a special business object.
- **[logOutUser()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_logoutuser.htm&release=264.0.0&type=5)**  
    This main function invokes several methods to clear cookies, sessions, cache, and any user-related data. It terminates the backend processes that are running and initiates the login screen.
- **[removeCustomDataSource(objectClassName)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_removecustomdatasource.htm&release=264.0.0&type=5)**  
    Custom data sources are used when the normal data source mechanism can't be applied. In the current framework, the data source name is derived from the business object name that uses this data source. Another use case could be that in certain situations a data source that differs from the default data source configured for the business object must be used. `removeCustomDataSource()` removes such a mapping and restores the default.
- **[resetNetworkCredentialsAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_resetnetworkcredentialsasync.htm&release=264.0.0&type=5)**  
    `Facade.resetNetworkCredentialsAsync()` is one of the KeyChain API methods that provides a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. `resetNetworkCredentialsAsync()` resets the username and password from secure storage.
- **[restartShortTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_restartshorttimer.htm&release=264.0.0&type=5)**  
    This function restarts the short timer. If `restartShortTimer()` is called with a timer ID that doesn’t exist, a false value is returned. During the restart process, the duration of the short timer is reset to the initial value. The values of 'message' and 'appContextValues' remains as is.
- **[restartTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_restarttimer.htm&release=264.0.0&type=5)**  
    This function restarts the timer. If `restartTimer()` is called with a timer ID that doesn’t exist, a false value is returned. During the restart process, the duration of the short timer is reset to the initial value. The values of 'message' and 'appContextValues' remains as is.
- **[rollbackTransaction()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_rollbacktransaction.htm&release=264.0.0&type=5)**  
    Reset the SQL statement buffer maintained by the Facade.
- **[saveCorrelatedListAsync(listObject, nameOfSaveLO, mappingJSON)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savecorrelatedlistasync.htm&release=264.0.0&type=5)**  
    Fills the Facade's SQL-Statement buffer with statements must save the list items in the list combined with the list items of the nested lists. Depending on the object status these are INSERT, UPDATE or DELETE statements.
- **[saveFileAsync((content, fileType, compressed)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savefileasync.htm&release=264.0.0&type=5)**  
    This method saves the file.
- **[saveJSONFileAsync(jsonObject, compressed)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savejsonfileasync.htm&release=264.0.0&type=5)**  
    Save JSON content to a file. An optional parameter, `compressed`, enables the function to compress the JSON object.
- **[saveListAsync(listObject)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savelistasync.htm&release=264.0.0&type=5)**  
    Fill the Facades SQL statement buffer with statements required to save the list items in the list. Depending on the object status, these statements are INSERT, UPDATE, or DELETE statements. Note that this method doesn't save anything directly.
- **[saveObjectAsync(object)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_saveobjectasync.htm&release=264.0.0&type=5)**  
    Fill the Facades SQL statement buffer with statements required to save the object. Depending on the object status, these statements are INSERT, UPDATE, or DELETE statements. Note that this method doesn't save anything directly.
- **[secureGetAsync(key, defaultValue)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_securegetasync.htm&release=264.0.0&type=5)**  
    Get a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. `secureGetAsync()` gets the value of the key supplied; if no value is found, the default value is returned.
- **[secureSetAsync(key, value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_securesetasync.htm&release=264.0.0&type=5)**  
    Provides a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. `secureSetAsync()` saves the value of the key in iOS (KeyChain) / Android (Shared Preferences). For Android, if (version >= API Level 18), the value is encrypted; if (version < API Level 18), the value isn't encrypted.
- **[selectSQL(dataSource, dataSourceMethod, jsonParams)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_selectsql.htm&release=264.0.0&type=5)**  
    Run a custom Select SQL statement.
- **[sendEmailAsync(emailObject)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_sendemailasync.htm&release=264.0.0&type=5)**  
    You can now send emails from within the Consumer Goods Cloud offline mobile app. Using this method opens the compose view of the email client on the device. If more than one email client is registered, then the user is given an option to choose the email client.
- **[sendSMS(dial, message)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_sendsms.htm&release=264.0.0&type=5)**  
    Opens the SMS manager or the default SMS application on the device with the requested phone number and message to initiate sending an SMS directly from the CG Cloud offline mobile app.
- **[setGroupId(timerId, groupId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_setgroupid.htm&release=264.0.0&type=5)**  
    This function is used to create a timer in the logic action based on the specified parameters.
- **[setNetworkCredentialsAsync(userName, password)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_setnetworkcredentialsasync.htm&release=264.0.0&type=5)**  
    _Facade.setNetworkCredentialsAsync()_ is one of the KeyChain API methods for providing a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication.
- **[setPrintFont(printFontId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_setprintfont.htm&release=264.0.0&type=5)**  
    Sets the custom font for PDF printing in the Consumer Goods offline mobile app. After you set up a custom print font, you can’t switch to another custom print font during the application runtime.
- **[setQuickSearchDelay()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_setquicksearchdelay.htm&release=264.0.0&type=5)**  
    Sets the delay time in milliseconds for successive quick search operations.
- **[startBackgroundReplicaton()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startbackgroundreplication.htm&release=264.0.0&type=5)**  
    Starts a full replication including both upload and download.
- **[startBackgroundUpload()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startbackgroundupload.htm&release=264.0.0&type=5)**  
    Uploads changes without full synchronization, which helps to load data faster. This function is supported in the Consumer Goods Cloud Solution.
- **[startEndlessReplication(syncTimeInterval)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startendlessreplication.htm&release=264.0.0&type=5)**  
    Starts periodic background replication.
- **[startPhoneCall(dial)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startphonecall.htm&release=264.0.0&type=5)**  
    Opens the phone dialer application on the device with the requested phone number to initiate a phone call directly from the Consumer Goods Cloud offline mobile app.
- **[startShortTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startshorttimer.htm&release=264.0.0&type=5)**  
    This function starts the short timer. A formerly stopped short timer continues with the remaining duration.
- **[startThirdPartyAsync(url, jsonParams)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startthirdpartyasync.htm&release=264.0.0&type=5)**  
    You can call third-party apps from within the Consumer Goods Cloud (CG Cloud) offline mobile app on Android.
- **[startTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_starttimer.htm&release=264.0.0&type=5)**  
    This function starts the timer. A formerly stopped timer continues with the remaining duration.
- **[startTransaction()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_starttransaction.htm&release=264.0.0&type=5)**  
    Reset the SQL-Statement buffer maintained by the Facade.
- **[stopShortTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_stopshorttimer.htm&release=264.0.0&type=5)**  
    This function stops the short timer. If `stopshortTimer()` is called with a timer ID that doesn’t exist, the function returns a false value. The elapsed time is saved in the short timer.
- **[stopTimer(timerId)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_stoptimer.htm&release=264.0.0&type=5)**  
    This function stops the timer. If `stopTimer()` is called with a timer ID that doesn’t exist, the function returns a false value. The elapsed time is saved in the timer.
- **[UiCache.clearCache(true)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_uicache_clearcache.htm&release=264.0.0&type=5)**  
    This function clears the cache. It passes a Boolean value 'true'. If the value is true, the cache is cleared.
- **[updateAppContextValues(timerId, message)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updateappcontextvalues.htm&release=264.0.0&type=5)**  
    If `updateAppContextValues()` is called with a timer ID that doesn’t exist, timer isn’t created and false value is returned. This function can’t be used on callback-timers.
- **[updateBTPrefixSuffixAsync(prefix\[Code\], suffix\[Code\])](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updatebtprefixsuffiasync.htm&release=264.0.0&type=5)**  
    Changes the prefix and suffix based on the values passed.
- **[updateDuration(timerId, duration)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updateduration.htm&release=264.0.0&type=5)**  
    This function updates the timer duration.
- **[updateMessage(timerId, message)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updatemessage.htm&release=264.0.0&type=5)**  
    This function updates the message. If the `updateMessage()` is called with a non-existent timer ID, the timer isn’t created and false value is returned. This option can’t be used on callback-timers.
- **[updateShortDuration(timerId, duration)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updateshortduration.htm&release=264.0.0&type=5)**  
    This function updates the short timer duration.