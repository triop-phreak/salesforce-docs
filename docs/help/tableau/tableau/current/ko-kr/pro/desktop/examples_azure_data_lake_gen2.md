---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 221c262e5c3af0109c1c44be7b01eedf2567341cf6b288b92c051a66248a43ea
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aec996cdddb5a263dff48cfac170f7d31da3cc9445b8271bd95e7b2938a40387
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Azure Data Lake Storage Gen2

이 문서에서는 Azure Data Lake Storage Gen2를 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음 목록의 항목을 검토하십시오.

- OAuth를 통해 Azure Active Directory의 계정 자격 증명 가져오기
- Azure 저장소 끝점의 URL 가져오기
- Tableau는 인증에 OAuth만 지원합니다. 인증을 허용하려면 "connectors.tableau.com"을 허용 목록에 추가해야 합니다.

**참고:** 이 커넥터는 Azure 계정의 기본 테넌트만 사용합니다. Tableau에서 Azure Data Lake Storage Gen2 리소스를 사용하려면 기본 테넌트에 연결해야 합니다.

## 권장 사항

### 회사의 IT 정책을 사용하도록 사용자 지정 OAuth 클라이언트 설정

사용자 지정 OAuth 클라이언트를 사용하면 자체 IT 정책에 따라 OAuth 구성을 완전히 제어할 수 있습니다. 자체 OAuth 클라이언트를 사용하는 옵션을 통해 관리자는 Tableau 해제 주기와 Tableau의 OAuth 클라이언트 순환 일정 관리 업무에서 해방됩니다. 자체 OAuth 클라이언트를 구성하는 방법에 대한 자세한 내용은 [사이트에 대해 사용자 지정 OAuth 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm#custom)을 참조하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Azure Data Lake Storage Gen2를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.
2. 기본 브라우저에서 열리는 탭에서 다음을 수행합니다.
    
    1. Azure 계정을 사용하여 Azure Data Lake Storage Gen2에 로그인합니다. 목록에서 선택하거나 다른 계정 사용을 선택하여 이메일 주소 또는 전화 번호를 입력합니다.
    2. Tableau가 Azure Data Lake Storage Gen2 데이터에 액세스할 수 있도록 수락을 선택합니다.
    3. 브라우저 창을 닫으라는 알림이 나타나면 창을 닫습니다.
3. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. 찾아보기 탭에서 Azure 계정에 대한 Azure 저장소 끝점을 입력합니다.
        
        **참고:** 저장소 계정에 “Data Lake Storage Gen2”가 사용되도록 설정되어 있어야 합니다.
    2. 사용하려는 파일로 이동하여 선택합니다.
    
    또는
    
    - 파일 URL 탭에서 파일의 URL을 입력합니다.

### Azure 저장소 계정 정보

Tableau에서 Azure Data Lake Storage Gen2를 사용하는 경우 다음 중 하나 이상으로 설정된 저장소 계정을 사용해야 합니다.

- 액세스하려는 파일에 대해 명시적으로 부여된 읽기 권한(폴더에 대한 읽기/실행)
- 계정에 할당된 Storage Blob Data Reader 또는 Storage Blob Data Owner 역할

저장소 계정 설정에 대한 자세한 내용은 Microsoft 사이트에서 [Azure Data Lake Storage Gen2에 사용할 저장소 계정 만들기](https://docs.microsoft.com/ko-kr/azure/storage/blobs/create-data-lake-storage-account)를 참조하십시오.

Azure 저장소 계정에는 다양한 서비스에 연결된 다수의 끝점이 포함할 수 있습니다. Tableau에서는 "Data Lake Storage Gen2"를 사용하도록 설정한 저장소 끝점에 연결합니다.

저장소 계정이 구성되면 Blob 서비스에 대한 다음 CORS 옵션을 사용하도록 설정하여 Tableau의 적절한 액세스를 허용해야 합니다.

Allowed origins(허용된 원본)를 "\*"로 설정했으며 Allowed methods(허용된 메서드)를 "GET, OPTIONS"로 설정했습니다.

Allowed headers(허용된 헤더)를 "\*"로 설정했습니다.

Azure 저장소 계정에는 다양한 서비스에 연결된 다수의 끝점이 포함할 수 있습니다. Tableau에서는 "Data Lake Storage Gen2"를 사용하도록 설정한 저장소 끝점에 연결합니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.