---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbd4da411634480a076ae5b523391cf2adc03c081545ccaf0949d1775a59d208
title: PingOne으로 SAML 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/saml_config_pingone.md
canonical_url: https://help.tableau.com/current/online/ko-kr/saml_config_pingone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecc0971bb52b99e9397d604ba569f2689a113ba7196cf2a67b9f03e75c6742e1
description: Configure PingOne as a SAML identity provider for Tableau Cloud or TCM.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# PingOne으로 SAML 구성

SAML ID 공급자(IdP)로 PingOne을 사용하는 경우 이 항목의 정보를 사용하여 Tableau Cloud 또는 TCM(Tableau Cloud Manager)의 SAML 인증을 설정할 수 있습니다.

**참고:** 

- 이러한 단계는 타사 응용 프로그램에 의존하기 때문에 당사가 모르는 사이에 변경될 수 있습니다. 여기에 설명된 단계가 IdP 계정에 표시되는 화면과 일치하지 않는 경우 일반적인 [SAML 구성 단계](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#SAML)와 IdP 설명서와 함께 사용할 수 있습니다.
- 2022년 2월부터 Tableau에는 SAML SSO IdP(ID 공급자)를 통한 MFA(다단계 인증)가 필요합니다.
- IdP의 구성 단계는 Tableau에서 보는 것과 순서가 다를 수 있습니다.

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

PingOne에서 다음을 수행합니다.

**참고:** TCM의 경우 IdP의 'Tableau Cloud 응용 프로그램'을 사용하여 TCM 인증을 구성합니다.

1. 새 브라우저 탭이나 창을 열고 PingOne 계정에 로그인한 다음 Applications(응용 프로그램) 탭을 클릭합니다.
2. Application Catalog(응용 프로그램 카탈로그)에서 Tableau Cloud를 검색하여 선택합니다.
3. Setup(설정) 단추, Save & Publish(저장 및 게시) 단추를 클릭한 다음 SAML Metadata(SAML 메타데이터) 옆에 있는 Download(다운로드) 링크를 클릭하고, PingOne SAML 메타데이터 파일을 컴퓨터에 저장합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/saml_config_pingone3.png)

## 2단계: Tableau Cloud 또는 TCM에서 SAML 구성

위 섹션에 설명된 대로 PingOne에서 SAML 메타데이터 파일을 다운로드한 후 다음 절차를 완료합니다.

**Tableau Cloud의 경우**

1. Tableau Cloud로 돌아가서 새 구성 페이지의 2\. Tableau에 메타데이터 업로드에서 파일 선택 단추를 클릭하고 PingOne 계정에서 다운로드한 SAML 메타데이터 파일로 이동합니다.
2. 계속해서 3단계: 특성 매핑으로 이동하고 설명된 대로 나머지 단계를 완료합니다.
3. 4\. 내장된 뷰에 대한 기본값 선택에서 선택적으로 내장된 뷰에 대한 사용자 인증 방법을 선택할 수 있습니다.
4. 저장하고 계속 단추를 클릭합니다.
5. 5\. Tableau Cloud 메타데이터 가져오기에서 메타데이터 내보내기 단추를 클릭하고 Tableau 메타데이터 파일을 컴퓨터에 저장합니다.
    
    기본적으로 파일 이름은 **saml\_sp\_metadata.xml**입니다.

**TCM의 경우**

1. TCM으로 돌아가서 인증 페이지의 2\. Tableau에 메타데이터 업로드에서 파일 선택 단추를 클릭하고 PingOne 계정에서 다운로드한 SAML 메타데이터 파일로 이동합니다.
2. 계속해서 3단계: 어설션 일치로 이동하고 설명된 대로 나머지 단계를 완료합니다.
3. 저장하고 계속 단추를 클릭합니다.
4. 4\. Tableau Cloud 메타데이터 가져오기에서 메타데이터 내보내기 단추를 클릭하고 Tableau 메타데이터 파일을 컴퓨터에 저장합니다.
    
    기본적으로 파일 이름은 **saml\_sp\_metadata.xml**입니다.

## 3단계. IdP에서 'Tableau Cloud 응용 프로그램' 구성

**참고:** TCM의 경우 IdP의 'Tableau Cloud 응용 프로그램'을 사용하여 TCM 인증을 구성합니다.

1. PingOne 계정으로 돌아가서 Tableau Cloud 응용 프로그램에서 Setup(설치)으로 이동합니다.
2. 1. SSO Instructions(SSO 지침) 페이지에서 Continue to Next Step(다음 단계로 계속)을 클릭합니다.
3. 2. Configure your connection(연결 구성) 페이지의 Upload Metadata(메타데이터 업로드)에서 Select File(파일 선택)을 클릭하고 Tableau Cloud 또는 TCM에서 저장한 Tableau Cloud 또는 TCM 메타데이터 파일을 업로드합니다.
4. Continue to Next Step(다음 단계로 계속)을 클릭합니다.

PingOneSAML 구성 과정에서 Tableau Cloud 또는 TCM 메타데이터를 가져오는 경우 메타데이터에 내장된 인증서가 IdP 응용 프로그램 정의에 적용되지 않습니다. 이로 인해 사용자가 SAML 사이트에서 로그아웃할 때 다음과 같은 오류가 발생할 수 있습니다.

_It looks like the signing certificate has not been configured(로그인 인증서가 구성되지 않은 것 같습니다)._

### PingOne 인증서 구성

로그아웃 오류를 해결하기 위해 Tableau Cloud 또는 TCM에서 인증서를 다운로드하여 DER 인코딩에서 Base-64 인코딩으로 변환한 다음 PingOne에 업로드할 수 있습니다.

인증서 변환 단계는 Windows에만 적용됩니다.

Tableau Cloud에서 다음을 수행합니다.

1. Tableau Cloud로 돌아가서 SAML이 선택되었으며 New Configuration(새 구성) 페이지에 있는지 확인합니다.
2. 5\. Tableau Cloud 메타데이터 가져오기의 방법 2: 메타데이터 복사 및 인증서 다운로드에서 인증서 다운로드 단추를 클릭하고 .cer 파일을 컴퓨터에 저장합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/saml_config_pingone5.png)

또는 TCM에서 다음을 수행합니다.

1. TCM으로 돌아가서 SAML이 선택되었으며 인증 페이지에 있는지 확인합니다.
2. 4\. Tableau Cloud 메타데이터 가져오기의 방법 2: 메타데이터 복사 및 인증서 다운로드에서 인증서 다운로드 단추를 클릭하고 .cer 파일을 컴퓨터에 저장합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/saml_config_pingone5.png)

컴퓨터에서 다음을 수행합니다.

1. 다운로드한 .cer 파일을 두 번 클릭하고 열기를 클릭합니다.
2. 인증서 대화 상자에서 세부 정보 탭을 선택하고 파일에 복사를 클릭합니다.
3. 인증서 내보내기 마법사에서 다음을 수행합니다.
    
    1. 시작 페이지에서 다음을 클릭한 다음 Base 64로 인코딩된 X.509(.CER)을 선택합니다.
    2. 다음을 클릭하고 내보내는 파일의 이름과 위치를 지정합니다.
    3. 다음을 클릭하고 요약 정보를 검토한 다음 마침을 클릭합니다.

PingOne에서 다음을 수행합니다.

1. PingOne 계정에서 Tableau Cloud 또는 TCM의 응용 프로그램 설정 페이지로 돌아갑니다.
2. 2단계. Configure your connection(연결 구성)의 Verification Certificate(확인 인증서)에서 Choose File(파일 선택)을 클릭하고 앞서 만든 새 .cer 파일을 업로드합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/saml_config_pingone6.png)

## 4단계: SAML 구성 테스트

PingOne에서 다음을 수행합니다.

- PingOne에 샘플 사용자를 추가하고 Tableau Cloud 또는 TCM 응용 프로그램에 할당합니다.

Tableau Cloud에서 다음을 수행합니다.

1. SAML 구성을 테스트할 PingOne 사용자를 Tableau Cloud에 추가합니다.
    
    - Tableau Cloud에서 사용자를 추가하려면 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 항목을 참조하십시오.
    - TCM에서 사용자를 추가하려면 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm) 항목을 참조하십시오.
2. 다음 작업 중 _하나_를 수행합니다.
    
    - Tableau Cloud에서 7\. 구성 테스트 아래에서 구성 테스트 단추를 클릭합니다.
    - TCM의 인증 페이지에서 6\. 구성 테스트 아래에서 구성 테스트 단추를 클릭합니다.

잠긴 시나리오를 방지하려면 SAML 구성을 테스트하는 것이 좋습니다. 구성을 테스트하면 사용자의 인증 유형을 SAML로 변경하기 전에 SAML을 올바르게 구성했는지 확인할 수 있습니다. 구성을 성공적으로 테스트하려면 로그인할 수 있는 사용자가 IdP에 이미 프로비저닝되어 있고 SAML 인증 유형이 구성된 상태로 Tableau Cloud 또는 TCM에 추가된 사용자가 한 명 이상 있는지 확인합니다.

## 5단계: SAML 지원 Tableau Cloud 사이트 또는 TCM에 사용자 더 추가

사이트에 사용자를 더 추가하려면 아래 단계를 수행합니다. 이 섹션에 설명된 절차는 Tableau Cloud 또는 TCM의 사용자 페이지에서 수행됩니다.

1. 위의 단계를 완료한 후 왼쪽 패널에서 사용자 페이지로 이동합니다.
2. 다음에 설명된 절차를 따릅니다.
    
    - Tableau Cloud의 경우 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 항목
    - TCM의 경우 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm) 항목