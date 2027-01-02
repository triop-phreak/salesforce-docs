---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeb0e3a0425737e7cbb02df9b60b1d02b2988e15047cffd1853e3200cd19d362
title: AD FS로 SAML 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/saml_config_adfs.md
canonical_url: https://help.tableau.com/current/online/ko-kr/saml_config_adfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eae85d35e8272e730baaabcd71b9216de4512e7d69af03d6739281792af648b4
description: Configure AD FS as a SAML identity provider for Tableau Cloud or TCM.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# AD FS로 SAML 구성

AD FS(Active Directory Federation Services)를 SAML ID 공급자로 구성하고 Tableau Cloud 또는 TCM(Tableau Cloud Manager)을 지원되는 SSO(Single Sign-On) 응용 프로그램에 추가할 수 있습니다.SAML 및 Tableau Cloud 또는 TCM에 AD FS를 통합하면 사용자가 표준 네트워크 자격 증명을 사용하여 Tableau Cloud 또는 TCM에 로그인할 수 있습니다.

**참고:** 

- 이러한 단계는 타사 응용 프로그램에 의존하기 때문에 당사가 모르는 사이에 변경될 수 있습니다. 여기에 설명된 단계가 IdP 계정에 표시되는 화면과 일치하지 않는 경우 일반적인 [SAML 구성 단계](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#SAML)와 IdP 설명서와 함께 사용할 수 있습니다.
- 2022년 2월부터 Tableau에는 SAML SSO IdP(ID 공급자)를 통한 MFA(다단계 인증)가 필요합니다.
- IdP의 구성 단계는 Tableau에서 보는 것과 순서가 다를 수 있습니다.

## 필수 요건

AD FS로 Tableau Cloud 또는 TCM 및 SAML을 구성하려면 환경에 다음이 필요합니다.

- AD FS 2.0 이상 및 IIS가 설치되어 있으며 Microsoft Windows Server 2008 R2 이상을 실행하는 서버
- AD FS 서버에 보안을 적용하는 것이 좋습니다(예: 역방향 프록시 사용). 방화벽 외부에서 AD FS 서버에 액세스할 수 있게 되면 Tableau에서 AD FS가 호스팅하는 로그인 페이지로 사용자를 리디렉션할 수 있습니다.
- Tableau Cloud의 경우 Tableau 및 MFA 인증을 사용하는 사이트 관리자 계정. SAML Single Sign-On에 실패하더라도 사이트 관리자로 Tableau Cloud에 로그인할 수 있습니다.
- TCM의 경우 Tableau 및 MFA 인증을 사용하는 Cloud 관리자 계정. SAML의 Single Sign-On에 실패하더라도 TCM에 계속 로그인할 수 있습니다.

## 1단계: 시작하기

Tableau Cloud에서 다음을 수행합니다.

1. Tableau Cloud 사이트에 사이트 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 인증 탭에서 새 구성 단추를 클릭하고 인증 드롭다운에서 SAML을 선택한 다음 구성의 이름을 입력합니다.
    
    ![Tableau Cloud 사이트 인증 설정의 새 구성 페이지 스크린샷](/tableau/current/ko-kr/online/ko-kr/Img/saml_config_site3.png)
    
    **참고:** 2025년 1월(Tableau 2024.3) 이전에 만든 구성은 이름을 바꿀 수 없습니다.

또는 TCM에서 다음을 수행합니다.

1. TCM에 Cloud 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 추가 인증 방법 사용 확인란을 선택하고 인증 드롭다운에서 SAML을 선택합니다.
3. 구성(필수) 드롭다운 화살표를 클릭합니다.

AD FS에서 다음을 수행합니다.

아래는 AD FS 메타데이터를 내보내서 Tableau Cloud 또는 TCM으로 가져오는 절차입니다.또한 메타데이터가 Tableau에 대해 올바르게 구성되고 인코딩되었는지 확인한 다음 SAML 구성에 대한 다른 AD FS 요구 사항을 확인합니다.

1. AD FS 페더레이션 메타데이터를 XML 파일로 내보낸 다음 **https://_<adfs 서버 이름>_/federationmetadata/2007-06/FederationMetadata.xml**에서 파일을 다운로드합니다.
2. Sublime Text 또는 Notepad++ 같은 텍스트 편집기에서 메타데이터 파일을 열고 BOM이 없는 UTF-8로 올바르게 인코딩되었는지 확인합니다.
    
    파일에 다른 인코딩 유형이 표시되면 텍스트 편집기에서 올바른 인코딩으로 저장하십시오.
3. AD FS가 양식 기반 인증을 사용하는지 확인합니다.브라우저 창에서 로그인이 수행되므로 이 유형의 인증을 기본적으로 사용하도록 AD FS를 설정해야 합니다.
    
    **c:\\inetpub\\adfs\\ls\\web.config**를 편집하여 태그를 검색하고 목록의 첫 줄에 표시되도록 이동합니다.IIS가 파일을 자동으로 다시 로드할 수 있도록 파일을 저장합니다.
    
    **참고:****c:\\inetpub\\adfs\\ls\\web.config** 파일이 보이지 않으면 AD FS 서버에 IIS가 설치 및 구성되지 않은 것입니다.
4. 추가 AD FS 신뢰 당사자 식별자를 구성합니다.이렇게 하면 시스템에서 모든 SAML 로그아웃 관련 AD FS 문제가 해결됩니다.
    
    다음 작업 중 하나를 수행합니다.
    
    Windows Server 2008 R2:
    
    1. **AD FS 2.0**에서 앞서 Tableau Cloud 또는 TCM에 대해 만든 신뢰 당사자를 마우스 오른쪽 단추로 클릭하고 **속성**을 클릭합니다.
    2. **식별자** 탭의 **신뢰 당사자 식별자** 상자에 **https://<tableauservername>/public/sp/metadata**를 입력한 다음 **추가**를 클릭합니다.
    
    Windows Server 2012 R2:
    
    1. **AD FS 관리**의 **신뢰 당사자 트러스트** 목록에서 앞서 Tableau Cloud 또는 TCM에 대해 만든 신뢰 당사자를 마우스 오른쪽 단추로 클릭하고 **속성**을 클릭합니다.
    2. **식별자** 탭의 **신뢰 당사자 식별자** 상자에 **https://<tableauservername/public/sp/metadata**를 입력한 다음 **추가**를 클릭합니다.

## 2단계: Tableau Cloud 또는 TCM에서 SAML 구성

위 섹션에 설명된 대로 AD FS에서 SAML 메타데이터 파일을 저장한 후 다음 절차를 완료합니다.

**Tableau Cloud의 경우**

1. Tableau Cloud로 돌아가서 새 구성 페이지의 2.Tableau에 메타데이터 업로드에서 파일 선택 단추를 클릭하고 AD FS에서 내보낸 SAML 메타데이터 파일(FederationMetadata.xml)로 이동합니다.이렇게 하면 IdP 엔터티 ID 및 SSO 서비스 URL 값이 자동으로 채워집니다.
2. 3.특성 매핑을 건너뜁니다. 아래 섹션에서 Tableau Cloud가 예상하는 특성 이름과 일치하도록 AD FS에 클레임 규칙을 만들 것이기 때문입니다.
3. 4.내장된 뷰의 기본값 선택(선택 사항)의 경우 사용자가 내장된 콘텐츠에 액세스할 때 사용하려는 동작을 선택합니다.
4. 저장하고 계속 단추를 클릭합니다.
5. 5.Tableau Cloud 메타데이터 가져오기에서 메타데이터 내보내기 단추를 클릭하고 Tableau 메타데이터 파일을 컴퓨터에 저장합니다.
    
    기본적으로 파일 이름은 **saml\_sp\_metadata.xml**입니다.

**TCM의 경우**

1. TCM으로 돌아가서 인증 페이지의 2.Tableau에 메타데이터 업로드에서 파일 선택 단추를 클릭하고 AD FS에서 내보낸 SAML 메타데이터 파일(FederationMetadata.xml)로 이동합니다.이렇게 하면 IdP 엔터티 ID 및 SSO 서비스 URL 값이 자동으로 채워집니다.
2. 3.특성 매핑을 건너뜁니다. 아래 섹션에서 TCM이 예상하는 특성 이름과 일치하도록 AD FS에 클레임 규칙을 만들 것이기 때문입니다.
3. 저장하고 계속 단추를 클릭합니다.
4. 4.Tableau Cloud 메타데이터 가져오기에서 메타데이터 내보내기 단추를 클릭하고 Tableau 메타데이터 파일을 컴퓨터에 저장합니다.
    
    기본적으로 파일 이름은 **saml\_sp\_metadata.xml**입니다.

## 3단계: IdP에서 'Tableau Cloud 응용 프로그램' 구성

Tableau Cloud 또는 TCM 로그인 요청을 허용하도록 AD FS를 구성하려면 여러 단계를 처리해야 하며, 이러한 단계는 Tableau Cloud 또는 TCM 메타데이터 파일을 AD FS로 가져오는 것부터 시작됩니다.

1. 다음 중 하나를 수행하여 **신뢰 당사자 트러스트 추가 마법사**를 엽니다.

Windows Server 2008 R2:

1. **시작 메뉴**\> **관리 도구** \> **AD FS 2.0**을 선택합니다.
2. **AD FS 2.0**의 **트러스트 관계**에서 **신뢰 당사자 트러스트** 폴더를 마우스 오른쪽 단추로 클릭한 다음 **신뢰 당사자 트러스트 추가**를 클릭합니다.

Windows Server 2012 R2:

1. **서버 관리자**를 연 다음 **도구** 메뉴에서 **AD FS 관리**를 클릭합니다.
2. **AD FS 관리**의 **동작** 메뉴에서 **신뢰 당사자 트러스트 추가**를 클릭합니다.

6. **신뢰 당사자 트러스트 추가 마법사**에서 **시작**을 클릭합니다.
7. **데이터 원본 선택** 페이지에서 **파일에서 신뢰 당사자에 대한 데이터 가져오기**를 선택한 다음 **찾아보기**를 클릭하고 Tableau Cloud 또는 TCM 메타데이터 파일을 찾습니다.
    
    기본적으로 파일 이름은 **saml\_sp\_metadata.xml**입니다.
8. **다음**을 클릭한 후 **표시 이름 지정 페이지**의 **표시 이름** 및 **참고** 상자에 신뢰 당사자 트러스트에 대한 이름 및 설명을 입력합니다.
9. 다음을 클릭하여 **지금 다단계 인증을 구성하시겠습니까?** 페이지를 건너뜁니다.
10. 다음을 클릭하여 **발급 권한 부여 규칙 선택** 페이지를 건너뜁니다.
11. 다음을 클릭하여 **트러스트 추가 준비 완료** 페이지를 건너뜁니다.
12. **마침** 페이지에서 **마법사를 끝내면 이 신뢰 당사자 트러스트에 대한 클레임 규칙 편집 대화 상자 열기** 확인란을 선택한 다음 **닫기**를 클릭합니다.

이제 **클레임 규칙 편집** 대화 상자에서 작업하여 AD FS가 전송하는 어설션이 Tableau Cloud 또는 TCM의 예상 어설션과 일치하는지 확인하는 규칙을 추가합니다.최소한 Tableau Cloud 또는 TCM에는 사용자 이름(이메일 주소 형식)이 필요합니다.그러나 이메일 주소에 더해 이름과 성을 포함하면 AD 계정과 동일한 사용자 이름이 Tableau Cloud 또는 TCM에 표시될 수 있습니다.

1. 클레임 규칙 편집 대화 상자에서 **규칙 추가**를 클릭합니다.
2. **규칙 유형 선택** 페이지의 **클레임 규칙 템플릿**에서 **LDAP 특성을 클레임으로 보내기**를 선택한 후 **다음**을 클릭합니다.
3. **클레임 규칙 구성** 페이지의 **클레임 규칙 이름**에 쉽게 알 수 있는 규칙 이름을 입력합니다.
4. **특성 저장소**에서 **Active Directory**를 선택하고 아래에 표시된 것처럼 매핑을 완성한 다음 **마침**을 클릭합니다.

매핑은 대/소문자를 구분하며 맞춤법이 정확해야 하므로 입력을 다시 한 번 확인하십시오.이 표에서는 일반적인 특성과 클레임 매핑을 보여 줍니다.사용 중인 특정 Active Directory 구성의 특성을 확인하십시오.

**참고:** Tableau Cloud 또는 TCM을 사용하려면 SAML 응답의 **NameID** 특성이 필요합니다.Tableau Cloud 또는 TCM의 사용자 이름을 매핑할 다른 특성을 제공해도 되지만 응답 메시지에는 **NameID** 특성이 포함되어야 합니다.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>LDAP 특성</th><th>나가는 클레임 유형</th></tr><tr><td><p>AD FS 버전에 따라:</p><p>User-Principal-Name<br><i>또는</i><br>E-Mail-Addresses</p></td><td><p>&nbsp;</p><p>email<br><i>또는</i><br>E-Mail Address<br></p></td></tr><tr><td>Given-Name</td><td>firstName</td></tr><tr><td>Surname</td><td>lastName</td></tr></tbody></table>

AD FS 2016 이상을 실행하는 경우 모든 클레임 값을 통과시키는 규칙을 추가해야 합니다.이전 버전의 AD FS를 실행하는 경우 다음 절차로 건너뛰어 AD FS 메타데이터를 내보냅니다.

1. **규칙 추가**를 클릭합니다.
2. **클레임 규칙 템플릿**에서 **Pass Through or Filter an Incoming Claim(들어오는 클레임 통과 또는 필터링)**을 선택합니다.
3. **클레임 규칙 이름**에 Windows를 입력합니다.
4. **규칙 편집 - Windows** 팝업에서 다음을 수행합니다.
    - **Incoming claim type(들어오는 클레임 유형)**에서 **Windows account name(Windows 계정 이름)**을 선택합니다.
    - **Pass through all claim values(모든 클레임 값 통과)**를 선택합니다.
    - **확인**을 클릭합니다.

Tableau Cloud에서 다음을 수행합니다.

1. Tableau Cloud로 돌아가서 새 구성 페이지의 3.특성 매핑에서 AD FS의 클레임 값을 Tableau Cloud에 채웁니다.
2. 저장하고 계속 단추를 클릭합니다.

또는 TCM에서 다음을 수행합니다.

1. TCM으로 돌아가서 인증 페이지의 3.특성 매핑에서 TCM의 AD FS에 있는 클레임 값을 채웁니다.
2. 저장하고 계속 단추를 클릭합니다.

## 4단계: Tableau Cloud 또는 TCM에서 SAML 구성 테스트

1. Tableau Cloud 또는 TCM에서 AD FS와 Tableau Cloud 또는 TCM에 샘플 사용자를 추가하여 SAML 구성을 테스트합니다.
    
    - Tableau Cloud에서 사용자를 추가하려면 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 항목을 참조하십시오.
    - TCM에서 사용자를 추가하려면 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm) 항목을 참조하십시오.

## 3단계.IdP에서 Tableau Cloud 응용 프로그램 구성

Tableau Cloud 로그인 요청을 허용하도록 AD FS를 구성하려면 여러 단계를 처리해야 하며, 이러한 단계는 Tableau Cloud 메타데이터 파일을 AD FS에 가져오는 것부터 시작됩니다.

1. 다음 중 하나를 수행하여 **신뢰 당사자 트러스트 추가 마법사**를 엽니다.

Windows Server 2008 R2:

1. **시작 메뉴**\> **관리 도구** \> **AD FS 2.0**을 선택합니다.
2. **AD FS 2.0**의 **트러스트 관계**에서 **신뢰 당사자 트러스트** 폴더를 마우스 오른쪽 단추로 클릭한 다음 **신뢰 당사자 트러스트 추가**를 클릭합니다.

Windows Server 2012 R2:

1. **서버 관리자**를 연 다음 **도구** 메뉴에서 **AD FS 관리**를 클릭합니다.
2. **AD FS 관리**의 **동작** 메뉴에서 **신뢰 당사자 트러스트 추가**를 클릭합니다.

6. **신뢰 당사자 트러스트 추가 마법사**에서 **시작**을 클릭합니다.
7. **데이터 원본 선택** 페이지에서 **파일에서 신뢰 당사자에 대한 데이터 가져오기**를 선택한 다음 **찾아보기**를 클릭하고 Tableau Cloud 메타데이터 파일을 찾습니다.
    
    기본적으로 파일 이름은 **saml\_sp\_metadata.xml**입니다.
8. **다음**을 클릭한 후 **표시 이름 지정 페이지**의 **표시 이름** 및 **참고** 상자에 신뢰 당사자 트러스트에 대한 이름 및 설명을 입력합니다.
9. 다음을 클릭하여 **지금 다단계 인증을 구성하시겠습니까?** 페이지를 건너뜁니다.
10. 다음을 클릭하여 **발급 권한 부여 규칙 선택** 페이지를 건너뜁니다.
11. 다음을 클릭하여 **트러스트 추가 준비 완료** 페이지를 건너뜁니다.
12. **마침** 페이지에서 **마법사를 끝내면 이 신뢰 당사자 트러스트에 대한 클레임 규칙 편집 대화 상자 열기** 확인란을 선택한 다음 **닫기**를 클릭합니다.

이제 **클레임 규칙 편집** 대화 상자에서 작업하여 AD FS가 전송하는 어설션이 Tableau Cloud의 예상 어설션과 일치하는지 확인하는 규칙을 추가합니다.최소한 Tableau Cloud에는 사용자 이름(이메일 주소 형식)이 필요합니다.그러나 이메일 주소에 더해 이름과 성을 포함하면 AD 계정과 동일한 사용자 이름이 Tableau Cloud에 표시될 수 있습니다.

1. 클레임 규칙 편집 대화 상자에서 **규칙 추가**를 클릭합니다.
2. **규칙 유형 선택** 페이지의 **클레임 규칙 템플릿**에서 **LDAP 특성을 클레임으로 보내기**를 선택한 후 **다음**을 클릭합니다.
3. **클레임 규칙 구성** 페이지의 **클레임 규칙 이름**에 쉽게 알 수 있는 규칙 이름을 입력합니다.
4. **특성 저장소**에서 **Active Directory**를 선택하고 아래에 표시된 것처럼 매핑을 완성한 다음 **마침**을 클릭합니다.

매핑은 대/소문자를 구분하며 맞춤법이 정확해야 하므로 입력을 다시 한 번 확인하십시오.이 표에서는 일반적인 특성과 클레임 매핑을 보여 줍니다.사용 중인 특정 Active Directory 구성의 특성을 확인하십시오.

**참고:** Tableau Cloud를 사용하려면 SAML 응답의 **NameID** 특성이 필요합니다.Tableau Cloud의 사용자 이름을 매핑할 다른 특성을 제공해도 되지만 응답 메시지에는 **NameID** 특성이 포함되어야 합니다.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>LDAP 특성</th><th>나가는 클레임 유형</th></tr><tr><td><p>AD FS 버전에 따라:</p><p>User-Principal-Name<br><i>또는</i><br>E-Mail-Addresses</p></td><td><p>&nbsp;</p><p>email<br><i>또는</i><br>E-Mail Address<br></p></td></tr><tr><td>Given-Name</td><td>firstName</td></tr><tr><td>Surname</td><td>lastName</td></tr></tbody></table>

AD FS 2016 이상을 실행하는 경우 모든 클레임 값을 통과시키는 규칙을 추가해야 합니다.이전 버전의 AD FS를 실행하는 경우 다음 절차로 건너뛰어 AD FS 메타데이터를 내보냅니다.

1. **규칙 추가**를 클릭합니다.
2. **클레임 규칙 템플릿**에서 **Pass Through or Filter an Incoming Claim(들어오는 클레임 통과 또는 필터링)**을 선택합니다.
3. **클레임 규칙 이름**에 Windows를 입력합니다.
4. **규칙 편집 - Windows** 팝업에서 다음을 수행합니다.
    - **Incoming claim type(들어오는 클레임 유형)**에서 **Windows account name(Windows 계정 이름)**을 선택합니다.
    - **Pass through all claim values(모든 클레임 값 통과)**를 선택합니다.
    - **확인**을 클릭합니다.

Tableau Cloud에서 다음을 수행합니다.

1. Tableau Cloud로 돌아가서 새 구성 페이지의 3.특성 매핑에서 AD FS의 클레임 값을 Tableau Cloud에 채웁니다.
2. 저장하고 계속 단추를 클릭합니다.

## 4단계: Tableau Cloud에서 SAML 구성 테스트

1. Tableau Cloud에서 AD FS와 Tableau Cloud에 샘플 사용자를 추가하여 SAML 구성을 테스트합니다.Tableau Cloud에서 사용자를 추가하려면 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 항목을 참조하십시오.
2. 새 구성 페이지로 돌아가서 7.구성 테스트 아래에서 구성 테스트 단추를 클릭합니다.

잠긴 시나리오를 방지하려면 SAML 구성을 테스트하는 것이 좋습니다. 구성을 테스트하면 사용자의 인증 유형을 SAML로 변경하기 전에 SAML을 올바르게 구성했는지 확인할 수 있습니다. 구성을 성공적으로 테스트하려면 로그인할 수 있는 사용자가 IdP에 이미 프로비저닝되어 있고 SAML 인증 유형이 구성된 상태로 Tableau Cloud 또는 TCM에 추가된 사용자가 한 명 이상 있는지 확인합니다.

## 5단계: SAML 지원 Tableau Cloud 사이트에 사용자 더 추가

사이트에 사용자를 더 추가하려면 아래 단계를 수행합니다.이 섹션에 설명된 절차는 Tableau Cloud의 사용자 페이지에서 수행됩니다.

1. 위의 단계를 완료한 후 왼쪽 패널에서 사용자 페이지로 이동합니다.
2. [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 항목에 설명된 절차를 따르십시오.또는 [사용자 가져오기](https://help.tableau.com/current/online/ko-kr/users_import.htm) 항목에 설명된 다음 절차에 따라 .csv 파일을 사용하여 사용자를 추가할 수 있습니다.

잠긴 시나리오를 방지하려면 SAML 구성을 테스트하는 것이 좋습니다. 구성을 테스트하면 사용자의 인증 유형을 SAML로 변경하기 전에 SAML을 올바르게 구성했는지 확인할 수 있습니다. 구성을 성공적으로 테스트하려면 로그인할 수 있는 사용자가 IdP에 이미 프로비저닝되어 있고 SAML 인증 유형이 구성된 상태로 Tableau Cloud 또는 TCM에 추가된 사용자가 한 명 이상 있는지 확인합니다.

## 5단계: SAML 지원 Tableau Cloud 사이트 또는 TCM에 사용자 더 추가

사이트에 사용자를 더 추가하려면 아래 단계를 수행합니다.이 섹션에 설명된 절차는 Tableau Cloud 또는 TCM의 사용자 페이지에서 수행됩니다.

1. 위의 단계를 완료한 후 왼쪽 패널에서 사용자 페이지로 이동합니다.
2. 다음 항목 중 하나에 설명된 절차를 따르십시오.
    
    - Tableau Cloud의 경우 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 항목을 참조하십시오.또는 [사용자 가져오기](https://help.tableau.com/current/online/ko-kr/users_import.htm) 항목에 설명된 다음 절차에 따라 .csv 파일을 사용하여 사용자를 추가할 수 있습니다.
    - TCM의 경우 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm) 항목을 참조하십시오.또는 동일 항목의 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm##bulk-import-users) 섹션에 설명된 다음 절차에 따라 .csv 파일을 사용하여 사용자를 추가할 수 있습니다.

## AD FS를 사용한 SAML 지원을 위한 추가 요구 사항 및 팁

- AD FS와 Tableau Cloud 또는 TCM 사이에 SAML 통합을 설정한 후 Tableau를 업데이트하여 Active Directory에서 수행한 특정 사용자 변경 사항을 반영해야 합니다.사용자 추가 또는 제거를 예로 들 수 있습니다.
    
    사용자를 자동으로 또는 수동으로 추가할 수 있습니다.
    
    - **사용자 자동 추가:** AD 변경 사항을 Tableau Cloud 또는 TCM에 푸시하는 스크립트(PowerShell, Python 또는 배치 파일 사용)를 만듭니다.스크립트에서는 [tabcmd](https://help.tableau.com/current/online/ko-kr/tabcmd_cmd.htm) 또는 [Tableau REST API](https://help.tableau.com/current/online/ko-kr/dev_resources.htm)를 사용하여 Tableau Cloud과 상호 작용할 수 있습니다.스크립트에서는 [Tableau Cloud Manager REST API](https://help.tableau.com/current/online/ko-kr/dev_resources.htm)를 사용하여 TCM과 상호 작용할 수 있습니다.
    - **사용자 수동 추가:**Tableau Cloud 또는 TCM UI에 로그인하고, 사용자 페이지로 이동하고, 사용자 추가를 클릭하고, 사용자 이름으로 사용자 추가를 선택하고, 사용자의 사용자 이름을 입력하거나 사용자 정보가 포함된 .csv 파일을 업로드합니다.
    
    **참고:** 사용자는 제거하지만 사용자가 소유한 콘텐츠 자산은 유지하려면 사용자를 제거하기 전에 콘텐츠의 소유자를 변경하십시오.사용자를 삭제하면 사용자가 소유한 콘텐츠가 함께 삭제됩니다.
- Tableau Cloud 또는 TCM에서 사용자의 사용자 이름은 사용자의 고유 식별자입니다.Tableau Cloud 또는 TCM의 로그인 요청을 허용하도록 AD FS를 구성하는 단계에 설명된 대로 사용자의 Tableau Cloud 또는 TCM사용자 이름은 AD에 저장된 사용자 이름과 일치해야 합니다.
- [3단계: IdP에서 'Tableau Cloud 응용 프로그램' 구성](#idp)에서 AD FS와 Tableau Cloud 사이에 이름, 성 및 사용자 이름 특성이 일치하도록 AD FS에 클레임 규칙을 추가했습니다.또는 단계 **3.특성 매핑**을 Tableau Cloud에서 사용하여 동일한 작업을 수행할 수 있습니다.