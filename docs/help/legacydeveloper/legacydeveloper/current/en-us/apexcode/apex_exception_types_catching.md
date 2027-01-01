---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3cbb5cd72b556e85e654bd97d931f66d9dba10827b867af617c936a8ae865c9f
title: Catching Different Exception Types
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_exception_types_catching.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_types_catching.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 476c1cc5936d8a60154ebdb5455de1cb635d07350ab184078396b39181b98ed0
---
# Catching Different Exception Types

In the previous examples, we used the specific exception type in the catch block. We could have also just caught the generic Exception type in all examples, which catches all exception types. For example, try running this example that throws an SObjectException and has a catch statement with an argument type of Exception. The SObjectException gets caught in the catch block.

try {
    Merchandise\_\_c m = \[SELECT Name FROM Merchandise\_\_c WITH USER\_MODE LIMIT 1\];
    // Causes an SObjectException because we didn't retrieve
    // the Total\_Inventory\_\_c field.
    Double inventory = m.Total\_Inventory\_\_c;
**} catch(Exception e) {**
    System.debug('The following exception has occurred: ' + e.getMessage());    
}

Alternatively, you can have several catch blocks—a catch block for each exception type, and a final catch block that catches the generic Exception type. Look at this example. Notice that it has three catch blocks.

try {
    Merchandise\_\_c m = \[SELECT Name FROM Merchandise\_\_c WITH USER\_MODE LIMIT 1\];
    // Causes an SObjectException because we didn't retrieve
    // the Total\_Inventory\_\_c field.
    Double inventory = m.Total\_Inventory\_\_c;
} catch(DmlException e) {
    System.debug('DmlException caught: ' + e.getMessage());    
**} catch(SObjectException e) {**
    System.debug('SObjectException caught: ' + e.getMessage());    
} catch(Exception e) {
    System.debug('Exception caught: ' + e.getMessage());    
}

Remember that only one catch block gets executed and the remaining ones are bypassed. This example is similar to the previous one, except that it has a few more catch blocks. When you run this snippet, an SObjectException is thrown on this line: Double inventory = m.Total\_Inventory\_\_c;. Every catch block is examined in the order specified to find a match between the thrown exception and the exception type specified in the catch block argument:

1. The first catch block argument is of type DmlException, which doesn’t match the thrown exception (SObjectException.)
2. The second catch block argument is of type SObjectException, which matches our exception, so this block gets executed and the following message is written to the debug log: SObjectException caught: SObject row was retrieved via SOQL without querying the requested field: Merchandise\_\_c.Total\_Inventory\_\_c.
3. The last catch block is ignored since one catch block has already executed.

The last catch block is handy because it catches any exception type, and so catches any exception that was not caught in the previous catch blocks. Suppose we modified the code above to cause a NullPointerException to be thrown, this exception gets caught in the last catch block. Execute this modified example. You’ll see the following debug message: Exception caught: Attempt to de-reference a null object.

try {
    String s;
    Boolean b = s.contains('abc'); // Causes a NullPointerException
} catch(DmlException e) {
    System.debug('DmlException caught: ' + e.getMessage());    
} catch(SObjectException e) {
    System.debug('SObjectException caught: ' + e.getMessage());    
} catch(Exception e) {
    System.debug('Exception caught: ' + e.getMessage());    
}