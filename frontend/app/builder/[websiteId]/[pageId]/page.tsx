'use client';

import WebsiteBuilder from '../../../../components/builder/WebsiteBuilder';

interface BuilderPageProps {
  params: {
    websiteId: string;
    pageId: string;
  };
}

export default function BuilderPage({ params }: BuilderPageProps) {
  return <WebsiteBuilder websiteId={params.websiteId} pageId={params.pageId} />;
}