---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fad143941ec2fec76b9ed95bcd06a4368458ca0427eea662b94847afa4490cb
title: SAML
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/saml.md
canonical_url: https://help.tableau.com/current/online/ko-kr/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7789f1d13db054ded684626572a26787755fc5a39119686fd2740bb5ad581e52
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SAML

SAML(Security Assertion Markup Language)은 보안 웹 도메인이 사용자 인증 및 권한 부여 데이터를 교환할 수 있는 XML 표준입니다. 외부 IdP(ID 공급자)를 사용하여 SAML 2.0을 통해 사용자를 인증하도록 Tableau Cloud 또는 TCM(Tableau Cloud Manager)을 구성할 수 있습니다. Tableau에 저장되는 사용자 자격 증명은 없으며 SAML을 사용하면 Tableau를 조직의 SSO(Single Sign-On) 환경에 추가할 수 있습니다.

SAML을 통한 사용자 인증은 데이터 원본, 통합 문서 등과 같은 Tableau Cloud 콘텐츠에 대한 사용 권한 및 권한을 적용하지 않습니다. 또한 통합 문서 및 데이터 원본이 연결되는 기초 데이터에 대한 액세스를 제어하지 않습니다.

**참고:** Tableau Cloud는 브라우저 및 Tableau Mobile 앱에서 서비스 공급자와 IdP가 시작한 SAML을 모두 지원합니다. Tableau Desktop의 SAML 연결은 서비스 공급자가 시작해야 합니다.

## 인증 개요

다음 이미지는 일반적인 서비스 공급자가 시작한 흐름에서 Single Sign-On을 사용하여 사용자를 인증하는 단계를 보여 줍니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/saml_about_cloud.png)

1. 사용자는 Tableau Cloud 또는 TCM 로그인 페이지로 이동하거나 게시된 통합 문서 URL을 클릭합니다.
2. Tableau가 클라이언트를 구성된 IdP로 리디렉션하여 인증 프로세스를 시작합니다.
3. IdP가 사용자의 사용자 이름 및 암호를 요청합니다. 사용자가 유효한 자격 증명을 제출한 후 IdP가 사용자를 인증합니다.
4. IdP는 SAML 응답의 형태로 클라이언트에 성공적인 인증을 반환합니다. 클라이언트가 SAML 응답을 Tableau Cloud 또는 TCM으로 전달합니다.
5. Tableau Cloud 또는 TCM은 SAML 응답의 사용자 이름이 Tableau Cloud 리포지토리에 저장된 허가된 사용자와 일치하는지 확인합니다. 일치가 확인되면 Tableau Cloud 또는 TCM이 클라이언트에 요청된 콘텐츠 또는 정보를 사용하여 응답합니다.

## 이 섹션의 다른 문서