import React from "react";

import Layout from "../../components/Layout";
import Seo from "../../components/Seo";

import { ProductQuery } from "../../types";
import { graphql, useStaticQuery } from "gatsby";
import { ProductPageLayout } from "../../components/products";

const CONSUMER_QUERY = graphql`
  query ConsumerQuery {
    products: allFile(
      filter: { relativePath: { glob: "products/consumer/*.md" } }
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

const ConsumerProductPage: React.FC = () => {
  const query = useStaticQuery<ProductQuery>(CONSUMER_QUERY);

  return (
    <Layout>
      <ProductPageLayout
        title="Consumer Goods"
        products={query.products.nodes}
      />
    </Layout>
  );
};

export const Head = () => <Seo title="Consumer Goods" path="/products/consumer" />;

export default ConsumerProductPage;
