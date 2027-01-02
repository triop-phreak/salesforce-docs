---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0357d3559bd70d6d90395f621c0c076d97f3d9a74f0ec21dfe4c33f438b7ff6
title: 사설 클라우드 데이터에 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75ffd5b4b73ecd893d66d71d3f9ba01dcd17f367b44f0a5817f57d531d3ae359
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사설 클라우드 데이터에 연결

이 항목에서는 데이터 원본 소유자가 사설 네트워크에서만 액세스할 수 있는 Amazon Redshift 및 Snowflake와 같은 클라우드 데이터에 연결하는 데이터 원본을 게시할 수 있는 방법을 설명합니다.

사설 클라우드 데이터에 연결하는 데이터 원본에는 데이터를 최신으로 유지하기 위해 Tableau Bridge가 필요합니다. 대부분의 경우 Tableau Cloud는 게시 프로세스의 일부로 Bridge가 필요하다는 것을 자동으로 감지합니다. 그러나 일부 경우 Bridge가 사용되도록 하려면 연결을 수동으로 구성해야 할 수 있습니다.

클라우드 데이터에 연결하는 [가상 연결](https://help.tableau.com/current/online/ko-kr/dm_vconn_create_conn.htm)을 게시할 때는 추가 단계 없이 Bridge를 사용할 수 있습니다.

이 항목에 설명된 작업에서는 이미 Bridge가 설치되어 있고 사이트 관리자가 관리하고 있다고 가정합니다.

Bridge는 통합 문서에 내장된 데이터 원본의 데이터를 최신 상태로 유지할 수 있도록 지원합니다. [내장된 데이터 원본 사용](https://help.tableau.com/current/online/ko-kr/to_bridge_eds.htm)을 참조하십시오.

## 제한 사항

Bridge는 일부 사설 클라우드 기반 데이터 원본에 대한 라이브 연결을 지원하지 않습니다. 여기에는 Google Drive, Box, OneDrive, Dropbox 및 Azure Data Lake Storage Gen2가 포함됩니다. 추출 연결을 사용하여 데이터를 최신 상태로 유지하십시오. 이러한 사설 클라우드 기반 데이터 원본에 연결할 때 Bridge 클라이언트 버전 20224.23.0209.1653 이상을 사용하십시오. 클라이언트를 업그레이드한 후 데이터 원본을 다시 게시해야 합니다.

## 사설 클라우드 기반 데이터 원본에 대한 일정 설정

다음 절차에 따라 Bridge 일정을 사용하여 사설 클라우드 기반 데이터 원본의 추출을 최신 상태로 유지하십시오.

1. Tableau 사용자 도움말에서 [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm) 항목의 1-7단계를 따릅니다.
2. 아직 Tableau Cloud에 로그인하지 않았다면 로그인하고 데이터 원본으로 이동합니다.
3. 데이터 원본 페이지에서 연결 탭을 클릭하고 연결 옆에 있는 확인란을 선택합니다.
4. 연결 옆에 있는 동작 드롭다운 메뉴에서 연결 편집을 선택합니다.
5. 대화 상자의 네트워크 유형 옆에서 사설망 라디오 단추를 선택하고 저장을 클릭합니다.
    
    ![선택한 네트워크 유형이 하이라이트된 연결 편집 대화 상자에 Tableau Online 또는 사설망이라는 두 가지 옵션이 포함되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_site_editconnection_private.png)
    
    **네트워크 유형 전환 정보**
    
    네트워크 유형을 변경해도 데이터 원본의 기존 일정에서 사용하는 네트워크 유형은 변경되지 않습니다.
    
    기존 일정이 연관된 데이터 원본의 네트워크 유형을 변경하는 경우 새 일정을 만들어야 합니다. 즉, 네트워크 유형을 변경하기 전에 새로 고침 일정을 만든 경우 지금 실행 옵션을 사용하기 전에 일정을 삭제해야 합니다. 새로 고침 일정 삭제에 대한 자세한 내용은 [새로 고침 일정 삭제](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#schedule_delete)을 참조하십시오.
    
    다음 단계를 진행하여 새 Bridge 종속 새로 고침 일정을 만들 때 이전 Bridge 새로 고침 일정을 자동으로 삭제할 수 있습니다.
6. 구성해야 하는 일정에 따라 아래 단계 중 하나를 수행하십시오.
    
    - Bridge 새로 고침 일정의 경우 [일정 추가 또는 기존 일정 업데이트](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#new_change_after_publish)에 설명된 단계를 따르십시오.
    - Bridge 레거시 일정의 경우 [새 Bridge 레거시 일정 추가 또는 기존 일정 업데이트](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#Add)에 설명된 단계를 따르십시오.
    
    **참고:** 이전에 Tableau Cloud 새로 고침 일정을 설정한 경우 Bridge 종속 일정을 저장할 때 자동으로 삭제됩니다.
7. 새로 고침 일정 단추를 클릭합니다.

## 라이브 연결을 사용하는 사설 클라우드 기반 데이터 원본 게시

다음 절차에 따라 Bridge 라이브 쿼리를 사용하여 사설 클라우드 기반 데이터 원본을 최신 상태로 유지하십시오.

Bridge는 일부 사설 클라우드 기반 데이터 원본에 대한 풀과의 라이브 연결 새로 고침을 지원하지 않습니다. 자세한 내용은 [제한 사항](#limitations)을 참조하십시오.[제한 사항](#limitations)

1. Tableau Desktop에서 데이터 원본을 만듭니다.
2. 서버 > 데이터 원본 게시를 선택하여 게시 프로세스를 시작합니다. 아직 Tableau Cloud에 로그인하지 않은 경우 메시지가 표시됩니다.
3. Tableau Cloud에 데이터 원본 게시 대화 상자에서 데이터 원본에 대한 다양한 옵션을 구성하고 다음을 수행해야 합니다.
    
    - 인증에서 편집을 클릭하고 내장된 비밀번호를 선택합니다.
    - 데이터 원본이 연결된 데이터 또는 데이터 원본을 구성한 방법에 따라 대화 상자는 기본적으로 라이브 연결을 게시하거나 라이브 연결 또는 추출을 게시하는 옵션을 제공할 수 있습니다. 옵션이 제공되는 경우 라이브 연결 유지 관리를 선택합니다.
4. 게시 단추를 클릭합니다. 이렇게 하면 대화 상자가 열립니다.
5. 대화 상자에서 Bridge로 게시 단추를 클릭합니다. 그러면 브라우저 창에 Tableau Cloud가 열립니다.
    
    ![Tableau Cloud 오류 메시지에는 Tableau Cloud를 공인 데이터 공급자 목록에 추가하라는 권장이 표시될 수 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_publish_vpc_live.png)
6. 게시 완료 대화 상자에서 완료 단추를 클릭합니다.
7. 데이터 원본 페이지에서 연결 탭을 클릭하고 연결 옆에 있는 확인란을 선택합니다.
8. 대화 상자에서 네트워크 유형 옆에 있는 사설망 라디오 단추가 자동으로 선택되지 않은 경우 선택하고 저장을 클릭합니다.
    
    ![선택한 네트워크 유형이 하이라이트된 연결 편집 대화 상자에 Tableau Online 또는 사설망이라는 두 가지 옵션이 포함되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_site_editconnection_private.png)

## OAuth 사용 사설 클라우드 기반 데이터 원본 게시

Tableau Bridge는 OAuth를 사용하는 사설 데이터와 OAuth를 사용하는 공용 데이터(사설 데이터에 조인된 공용 데이터)에 연결할 때 OAuth를 지원합니다. 대부분의 데이터 원본에서 라이브 연결과 추출된 데이터가 지원됩니다. OAuth 지원 Bridge 커넥터의 목록은 [인증](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm#Authenti)을 참조하십시오.

**참고**: Azure 데이터 원본에서 OAuth를 인증 유형으로 사용하는 경우 Tableau Desktop 대신 Tableau Cloud를 통해 데이터 원본을 게시해야 합니다.

저장된 자격 증명 또는 관리되는 키 체인 커넥터 모두 OAuth를 통해 지원됩니다. 기능 유형은 사용하는 커넥터에 따라 달라집니다.

1. Tableau Desktop에서는 사설 클라우드 데이터베이스에 보관된 데이터에 연결합니다.
2. 커넥터에 따라 인증 유형을 선택하라는 메시지가 표시될 수 있습니다. 옵션이 제공되는 경우 OAuth를 사용하여 로그인을 선택합니다.
3. 분석할 데이터를 준비하고 뷰 작성을 시작할 수 있는 데이터 원본 페이지가 열립니다.
4. 라이브 연결로 게시할지 추출로 게시할지 여부를 선택합니다. Salesforce와 같은 일부 데이터 원본은 라이브 연결을 지원하지 않습니다.
5. 추출의 경우 시트 탭을 클릭하여 추출을 만들고 저장합니다.
6. 서버 > 데이터 원본 게시를 선택하여 게시 프로세스를 시작합니다. 아직 Tableau Cloud에 로그인하지 않은 경우 로그인 메시지가 표시됩니다.
7. 인증에서 인증 유형을 클릭하여 선택합니다. 표시되는 옵션은 데이터 원본에 따라 다릅니다. 대부분의 경우 저장된 자격 증명이 권장됩니다. 자세한 내용은 [저장된 자격 증명을 사용하여 데이터 새로 고침](https://help.tableau.com/current/online/ko-kr/to_fresh_data_saved_credentials.htm)을 참조하십시오.

- 내 계정 설정에서 자격 증명 데이터 원본을 저장한 경우 내장 <_데이터 원본 이름_\>을 선택합니다.
- 추출된 데이터의 경우 새로 고침 액세스를 허용할지 여부를 선택합니다. 추출에 대한 새로 고침 액세스를 허용하면 일정을 설정하라는 메시지가 표시됩니다. 새로 고침 일정을 예약하려면 내장된 자격 증명을 사용해야 합니다.

9. Bridge가 필요한 경우 게시 작업 중에 연결이 비공개로 검색됩니다. 네트워크 연결 상태를 변경하려면 동작 메뉴를 클릭하고 연결 편집을 선택합니다.