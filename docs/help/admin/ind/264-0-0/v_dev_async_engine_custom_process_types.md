---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14aebdbc60340de0383a78adf54144e1cae871293a599a2cd6f3e287205536fe
title: Types of Custom Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_custom_process_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_custom_process_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64f2f66eb06e87f25f3ac8d1797081461010d7b918d1fec31ccfb001a3b11fca
description: The Async Engine can call many different types of custom processes. Use any of the several available processes in your solutions that use the Async Engine.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Types of Custom Process

The Async Engine can call many different types of custom processes. Use any of the several available processes in your solutions that use the Async Engine.

- Vlocity Integration Procedure (VIP):
    
    - The VIP name is the name defined in `<start|execute|finish>Process.name`. The name is defined in the format: `Type_SubType` and the VIP must be active.
    - For information on the VIP input parameters, see the process-specific sections.
- Callable Apex:
    
    - The Apex must use the [Callable Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_system_callable.htm).
    - The class name is the class name defined in `<start|execute|finish>Process.name`.
    - The `action` (`param0`) in your `call` method is the `start|execute|finish>Process.action`.
    - The `args` (`param1`) in your `call` method is the Input Payload defined in each process.
    - Ensure that the `return object` in your `call` method is in the format `Map<String, Object>` with the Output Payload defined in each process.
- VlocityOpenInterface Apex:
    
    - The Apex must use the VlocityOpenInterface.
    - The class name is the class name defined in `<start|execute|finish>Process.name`.
    - The `methodName` (`param0`) in your `invokeMethod` is the `<start|execute|finish>Process.action`.
    - The `input` (`param1`) in your `invokeMethod` is the Input Payload defined in each process.
    - The `output` (`param2`) in your `invokeMethod` is the Output Payload defined in each process.
    - The `options` (`param3`) in your `invokeMethod` is not used.
    - The `return boolean` in your `invokeMethod` can be used to add the `failed` node in the `output`. If your `output` doesn’t have a `failed` key in the Map then the `return boolean` is instead used as the `failed` key.
        
        - The `return boolean` value `True` is converted to `“failed”: false`.
        - The `return boolean` value `False` is converted to `“failed”: true`.
- VlocityOpenInterface2 Apex:
    
    - The Apex must use the VlocityOpenInterface2.
    - The class name is the class name defined in `<start|execute|finish>Process.name`.
    - The `methodName` (`param0`) in your `invokeMethod` is the `<start|execute|finish>Process.action`.
    - The `input` (`param1`) in your `invokeMethod` is the Input Payload defined in each process.
    - The `output` (`param2`) in your `invokeMethod` is the Output Payload defined in each process or is overwritten by the `return object`.
    - The`options` (`param3`) in your `invokeMethod` isn't used.
    - The `return object` in your `invokeMethod` can be used to overwrite the `output`. As a result, you can ignore or not use the output in your solution. We recommend doing one of the following with the `return object`.
        
        - Return null: `“return object” = null` . Instead you can use the `output` (`param2`) to return the Output Payload defined in each process.
        - Return Map<String, Object> and ignore the output: `“return object” = Map<String, Object>` with the Output Payload defined in each process below and then ignore the `output` (`param2`) as it's overwritten by the `return object`.