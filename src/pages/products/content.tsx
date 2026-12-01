import React from "react";

import Layout from "../../components/Layout";
import Seo from "../../components/Seo";

import { ProductQuery } from "../../types";
import { graphql, useStaticQuery } from "gatsby";
import { ProductPageLayout } from "../../components/products";

const CONTENT_QUERY = graphql`
  query ContentQuery {
    products: allFile(
      filter: { relativePath: { glob: "products/content/*.md" } }
    ) {
      nodes {
        childMarkdownRemark {
          frontmatter {
            name
            tagline
          }
          html
        }
      }
    }
  }
`;

const ContentProductPage: React.FC = () => {
  const query = useStaticQuery<ProductQuery>(CONTENT_QUERY);

  return (
    <Layout>
      <ProductPageLayout title="Content" products={query.products.nodes} />
    </Layout>
  );
};

export const Head = () => <Seo title="Content" path="/products/content" />;

export default ContentProductPage;
