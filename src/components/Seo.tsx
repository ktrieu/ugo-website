import { graphql, useStaticQuery } from "gatsby";
import React from "react";

interface SeoProps {
  title: string;
  path: string;
}

interface SeoQuery {
  site: {
    siteMetadata: {
      title: string;
      titleTemplate: string;
      description: string;
      url: string;
    };
  };
}

const SEO_QUERY = graphql`
  query SeoQuery {
    site {
      siteMetadata {
        title
        titleTemplate
        description
        url
      }
    }
  }
`;

const Seo: React.FC<SeoProps> = (props) => {
  const query = useStaticQuery<SeoQuery>(SEO_QUERY);

  return (
    <>
      <title>
        {query.site.siteMetadata.titleTemplate.replace("%s", props.title)}
      </title>
      <link rel="canonical" href={query.site.siteMetadata.url + props.path} />
      <meta name="description" content={query.site.siteMetadata.description} />
    </>
  );
};

export default Seo;
