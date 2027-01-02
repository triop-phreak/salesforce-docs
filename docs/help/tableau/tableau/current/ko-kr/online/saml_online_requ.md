---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3991150a60d43290bc670690e8f038b2875be5c97c00ad838f904de6b1e45b7e
title: Tableau Cloud에 대한 SAML 요구 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/ko-kr/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9b455f11f16d4c865733e663b5b4b2700fcc5e01edae87b698087ac265ed2d8
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud에 대한 SAML 요구 사항

Tableau Cloud 또는 TCM(Tableau Cloud Manager)에서 SAML을 구성하기 전에 요구 사항을 충족하기 위해 필요한 사항을 확인하십시오.

- [Tableau 구성을 위한 ID 공급자(IdP) 요구 사항](#idp-reqs)
- [SAML 호환성 참고 사항 및 요구 사항](#compatibility-notes)
- [Tableau 클라이언트 응용 프로그램에서 SAML SSO 사용](#saml-sso-tableau-client)
- [Tableau Bridge에서 인증 유형을 변경할 때의 효과](#bridge-consequences)
- [XML 데이터 요구 사항](#xml-data-reqs)

**참고:** Tableau Cloud 및 TCM에 대한 SAML 인증을 사용하려면 별도의 설정 및 앱 통합이 필요합니다.

## Tableau 구성을 위한 ID 공급자(IdP) 요구 사항

SAML 사용을 위해 Tableau Cloud 또는 TCM을 구성하려면 다음이 필요합니다.

- **MFA가 사용되는 SSO.** 2022년 2월부로 Tableau에는 SAML SSO IdP(ID 공급자)를 통한 MFA(다단계 인증)가 필요합니다.
    
    > [!WARNING]
    > 
    > **중요:** 이러한 요구 사항과 함께 [MFA 사용 TableauID](https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm)가 항상 구성되어 있는 전용 사이트 관리자 계정을 사용하는 것이 좋습니다. SAML 또는 IdP 관련 문제가 발생하는 경우 전용 MFA 사용 Tableau 계정을 사용하면 사이트에 항상 액세스할 수 있습니다.
- Tableau Cloud 사이트 또는 테넌트에 대한 관리자 액세스 권한. SAML을 사용하도록 설정할 Tableau Cloud 사이트 또는 테넌트에 관리자로 액세스할 수 있어야 합니다.
- SSO를 사용하여 Tableau Cloud 또는 TCM에 액세스할 사용자의 목록. Tableau에 대한 SSO(Single Sign-On) 액세스를 허용할 사용자의 사용자 이름(이메일 주소 형식)을 수집해야 합니다.
- SAML 2.0을 지원하는 IdP 계정. 외부 ID 공급자의 계정이 필요합니다. 몇 가지 예로 PingFederate, SiteMinder, Open AM 등이 있습니다. IdP는 SAML 2.0을 지원해야 하며 해당 계정에 대한 관리자 액세스 권한이 있어야 합니다.
- SHA256은 서명 알고리즘으로 사용됩니다. 2020년 5월부터 Tableau는 SHA-1 알고리즘으로 서명된 IdP 어설션 및 인증서를 차단합니다.
- XML 메타데이터 가져오기 및 내보내기를 지원하는 IdP 공급자. 수동으로 생성된 파일이 작동할 수 있지만 Tableau 기술 지원 부서는 파일 생성이나 관련 문제 해결에 대한 지원을 제공하지 않습니다.
- 최대 토큰 수명을 24일(2073600초) 이하로 적용하는 IdP 공급자. IdP가 Tableau의 최대 수명 설정(2073600초)보다 긴 최대 토큰 수명을 허용하는 경우 Tableau는 토큰을 유효한 것으로 인식하지 않습니다. 이 시나리오에서 사용자는 오류 메시지(_로그인하지 못했습니다. 다시 시도하십시오._)를 Tableau Cloud 또는 TCM에 로그인하려 할 때 받게 됩니다.

## SAML 호환성 참고 사항 및 요구 사항

- SP 또는 IdP 초기화: Tableau에서는 IdP(ID 공급자) 또는 SP(서비스 공급자)에서 시작되는 SAML 인증을 지원합니다.
- **SLO(싱글 로그아웃)**: Tableau는 SP(서비스 공급자)에서 시작한 SLO와 IdP(ID 공급자)에서 시작한 SLO를 모두 지원합니다.
    
    **참고:** 사이트 또는 테넌트의 SLO URL을 확인하려면 Tableau Cloud 사이트 또는 테넌트에서 생성되는 메타데이터 XML 파일을 다운로드하고 이를 참조하십시오. 다음 위치의 _일_로 이동하여 이 파일을 찾을 수 있습니다.
    
    - Tableau Cloud에서 설정 > 인증 > 새 구성 또는 구성 편집.
    - TCM에서 설정 > 인증.
- tabcmd 및 REST API: [tabcmd](https://help.tableau.com/current/online/ko-kr/tabcmd.htm) 또는 [Tableau REST API](https://help.tableau.com/current/api/rest_api/ko-kr/help.htm "REST API 도움말이 새 탭에서 열립니다.")를 사용하려면 사용자가 PAT(개인용 액세스 토큰)를 사용하여 Tableau Cloud에 로그인해야 합니다. [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/ko-kr/reference/index.html "새 탭에서 열린 TCM REST API 도움말")를 사용하려면 사용자가 PAT(개인용 액세스 토큰)를 사용하여 TCM에 로그인해야 합니다.
- 암호화된 어설션: Tableau는 일반 텍스트 또는 암호화된 어설션을 지원합니다.
- **Tableau Bridge 재구성 필요:** Tableau Bridge는 SAML 인증을 지원하지만 인증을 변경하려면 Bridge 클라이언트를 다시 구성해야 합니다. 자세한 내용은 [Tableau Bridge에서 인증 유형을 변경할 때의 효과](#bridge-consequences)을 참조하십시오.
- **필수 서명 알고리즘:** 모든 새 SAML 인증서에 대해 Tableau Cloud 또는 TCM에서는 SHA256(또는 이상) 서명 알고리즘을 요구합니다.
- **RSA 키 및 ECDSA 곡선 크기:** IdP 인증서에는 키 강도가 2048인 RSA 키 또는 곡선 크기가 256인 ECDSA가 포함되어야 합니다.
- **NameID 특성**: Tableau는 SAML 응답에 NameID 특성을 요구합니다.
- **사용자 지정 도메인:** Tableau Cloud 사이트에 [Tableau Cloud에서 사용자 지정 도메인 사용](https://help.tableau.com/current/online/ko-kr/custom_domain.htm)을 구성하는 경우 IDP의 응용 프로그램 설정에서 Tableau Cloud 엔터티 ID 및 ACS URL을 모두 업데이트하여 사용자 지정 도메인을 반영해야 합니다. 예를 들어 사용자 지정 도메인이 `analytics.example.com`인 경우 기본 Tableau Cloud URL 대신 해당 도메인을 사용하도록 이러한 URL을 업데이트합니다.

## Tableau 클라이언트 응용 프로그램에서 SAML SSO 사용

**참고:** Tableau Cloud에만 적용됩니다.

Tableau Cloud 사용자에게 SAML 자격 증명이 있는 경우에도 Tableau Desktop 또는 Tableau Mobile 앱에서 사이트에 로그인할 수 있습니다. 최고의 호환성을 위해서는 Tableau 클라이언트 응용 프로그램 버전이 Tableau Cloud 버전과 일치해야 합니다.

Tableau Desktop 또는 Tableau Mobile에서 Tableau Cloud에 연결하는 경우 서비스 공급자가 시작한 연결을 사용합니다.

### 인증된 사용자를 다시 Tableau 클라이언트로 리디렉션

사용자가 Tableau Cloud(SP 초기화 워크플로우 사용)에 로그인하는 경우 Tableau Cloud는 IdP에 SAML 요청(`AuthnRequest`)을 보내며, 이 요청에는 Tableau 응용 프로그램의 **RelayState** 값이 포함됩니다. 사용자가 Tableau Desktop, Tableau Mobile 등의 Tableau 클라이언트에서 Tableau Cloud에 로그인한 경우 사용자를 특정 Tableau 리소스로 리디렉션하기 위해 IdP의 SAML 응답 내에서 RelayState 값이 Tableau로 다시 반환되어야 합니다.

사용자가 IdP에서 직접 Tableau Cloud에 대한 로그인 프로세스를 시작하면(IdP에서 시작한 워크플로우 사용), IdP는 SAML 응답에 **RelayState** 값을 포함하여 사용자를 특정 Tableau 리소스로 리디렉션할 수 있습니다. 예를 들어 RelayState 값을 `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`로 설정할 수 있습니다.

이러한 시나리오에서 RelayState 값이 적절하게 반환되지 않으면 사용자가 로그인한 응용 프로그램으로 리디렉션되는 것이 아니라 웹 브라우저에서 사용자의 Tableau Cloud 홈 페이지로 이동됩니다.

ID 공급자 및 내부 IT 팀과 협력하여 IdP의 SAML 응답에 이 값이 포함되는지 확인합니다.

### Tableau Bridge에서 인증 유형을 변경할 때의 효과

사이트의 인증 유형을 변경하거나 IdP를 수정하면 예약된 추출 새로 고침에 Tableau Bridge를 사용하는 게시자가 클라이언트의 연결을 해제했다가 다시 연결하고 새 방법 또는 IdP 구성을 사용하여 다시 인증해야 합니다.

레거시 일정의 경우 Bridge 클라이언트 연결을 해제하면 모든 데이터 원본이 제거되므로 새로 고침 일정을 다시 설정해야 합니다. 온라인 일정의 경우 클라이언트를 다시 연결한 후 Bridge 클라이언트 풀을 다시 구성해야 합니다.

Tableau Cloud 사이트에서 직접 실행되는 Bridge 라이브 쿼리 또는 새로 고침(예: 클라우드의 기초 데이터에 대한 라이브 쿼리 또는 새로 고침)에는 인증 유형을 변경해도 영향을 미치지 않습니다.

인증 유형을 변경하기 전에 Bridge 사용자에게 사이트 인증에 대한 변경 내용을 알리는 것이 좋습니다. 그렇지 않을 경우 Bridge 클라이언트에서 인증 오류가 표시되거나 빈 데이터 원본 영역이 열릴 때 인증 유형이 변경된 것을 알게 됩니다.

## XML 데이터 요구 사항

Tableau Cloud 또는 TCM 및 IdP에서 생성된 XML 메타데이터 문서를 사용하여 SAML을 구성합니다. 인증 프로세스 중에 IdP 및 Tableau는 이러한 XML 문서를 사용하여 인증 정보를 교환합니다. XML이 이러한 요구 사항을 충족하지 않으면 SAML을 구성할 때 또는 사용자가 로그인을 시도할 때 오류가 발생할 수 있습니다.

### HTTP POST 및 HTTP REDIRECT

Tableau Cloud 또는 TCM은 SAML 통신을 위한 HTTP POST 및 REDIRECT 요청을 지원합니다. IdP가 내보낸 SAML 메타데이터 XML 문서에서 `Binding` 특성은 다음으로 설정될 수 있습니다.

- HTTP-POST
- HTTP-REDIRECT
- HTTP-POST-SimpleSign

### SAML 어설션을 사용한 동적 그룹 멤버십

**참고:** Tableau Cloud에만 적용됩니다.

2024년 6월(Tableau 2024.2)부터 SAML이 구성되어 있고 해당 기능의 설정이 사용하도록 설정된 경우 IdP(ID 공급자)가 전송한 SAML XML 응답에 포함된 사용자 지정 클레임을 통해 그룹 멤버십을 동적으로 제어할 수 있습니다.

구성된 경우 사용자 인증 중에 IdP는 사용자를 어설션할 그룹(`https://tableau.com/groups`)과 그룹 이름(예: "Group1" 및 "Group2")이라는 두 개의 사용자 지정 그룹 멤버십 클레임이 포함된 SAML 어설션을 전송합니다. Tableau는 어설션의 유효성을 검사한 다음 그룹 및 콘텐츠(사용 권한이 해당 그룹에 따라 달라짐)에 대한 액세스를 허용합니다.

자세한 내용은 [어설션을 사용한 동적 그룹 멤버십](https://help.tableau.com/current/online/ko-kr/to_add_users_groups.htm#assertions)를 참조하십시오.

**SAML XML 응답 예시**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### SAML 어설션의 사용자 특성

**참고:** Tableau Cloud에만 적용됩니다.

2025년 10월(Tableau 2025.3)부터 해당 기능 설정을 구성하고 사용하도록 설정한 경우, 로그인 시 IdP(ID 공급자)가 Tableau Cloud로 전송하는 SAML XML 응답의 사용자 특성 어설션을 Tableau Cloud에 전달할 수 있습니다. 이러한 사용자 특성은 Tableau의 사용자 특성 함수(`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`)와 함께 사용하여 콘텐츠를 동적으로 제어하고 사용자 지정할 수 있습니다. Tableau는 어설션의 유효성을 검사한 다음 콘텐츠에 대한 액세스를 허용할 수 있습니다.

자세한 내용은 [사용자 특성을 사용하여 데이터 액세스 사용자 지정 및 제어](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes)을 참조하십시오.

**SAML XML 응답 예시**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>