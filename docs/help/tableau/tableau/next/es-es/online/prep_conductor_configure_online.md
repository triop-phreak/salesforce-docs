---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16994f314bf4a02941d537d611e8c6de49c15cd14a821277d7f4a0b5b10804c4
title: Habilitar Tableau Prep Conductor en su sitio de Tableau Cloud
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/prep_conductor_configure_online.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/prep_conductor_configure_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 212196687902e88391bfeb4f5d04bd65d886b30484f32d9cfdc271b4acfb5426
description: Verify Tableau Prep Conductor is enabled on your Tableau Cloud site.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Habilitar Tableau Prep Conductor en su sitio de Tableau Cloud

Prep Conductor se habilita automáticamente en su sitio de Tableau Cloud después de comprar Data Management. Para obtener más información sobre cómo adquirir Data Management, póngase en contacto con su administrador de cuentas.

## Comprobar que Tableau Prep Conductor esté habilitado

1. Desde Tableau Prep Builder, inicie sesión en Tableau Cloud seleccionando **Servidor** > **Iniciar sesión**.
    
    Si el sitio está configurado para usar la autenticación de Tableau, escriba el nombre de usuario (la dirección de correo electrónico) y la contraseña que usa para Tableau Cloud y haga clic en Iniciar sesión. Si la autenticación de factor múltiple (MFA) está habilitada con la autenticación de Tableau, se le solicitará que verifique su identidad mediante la verificación que seleccionó durante el proceso de registro de MFA. Si inicia sesión en Tableau Cloud o se registra en MFA por primera vez, consulte [Registrarse para la autenticación multifactor](https://help.tableau.com/v0.0/online/es-es/to_signin.htm#mfa_register_user).
    
    Después de verificar su identidad, se le redirige a su sitio.
2. Abra cualquiera de sus flujos.
3. Compruebe si hay una pestaña de **Tareas programadas**. Si la pestaña está ahí, entonces Prep Conductor está habilitado.