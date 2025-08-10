import React from 'react';
import styled from 'styled-components';
import { FiBook, FiCheckCircle, FiXCircle, FiHeart, FiTrendingUp } from 'react-icons/fi';
import Layout from '../layouts/Layout';

const Container = styled.div`
  max-width: 700px;
  margin: 40px auto;
  background: var(--bg-card);
  border-radius: 16px;
  box-shadow: 0 2px 16px 0 rgba(80,80,180,0.06);
  padding: 32px;
  color: var(--text-primary);
  @media (max-width: 600px) {
    padding: 16px;
    margin: 16px;
  }
`;
const Section = styled.section`
  margin-bottom: 32px;
`;
const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
`;
const SubTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
`;
const Text = styled.p`
  font-size: 1rem;
  margin-bottom: 8px;
  color: var(--text-secondary);
`;

const EthicalFinanceGuide = () => (
  <Layout title="Ethical Finance Guide">
    <Container>
      <Title><FiBook /> Ethical Money Practices</Title>
      <Section>
        <SubTitle><FiXCircle color="#ef4444" /> Avoid Predatory Lending</SubTitle>
        <Text>Steer clear of high-interest loans, payday lending, and other exploitative financial practices that trap borrowers in debt cycles.</Text>
      </Section>
      <Section>
        <SubTitle><FiXCircle color="#ef4444" /> No Gambling or Speculation</SubTitle>
        <Text>Avoid gambling and speculative investments that rely on chance rather than productive economic activity. This includes casinos, lottery, and day trading.</Text>
      </Section>
      <Section>
        <SubTitle><FiHeart color="#4ade80" /> Responsible Giving</SubTitle>
        <Text>Donate to credible charities and causes. In India, consider verified NGOs like CRY, Goonj, or GiveIndia. Globally, research organizations with transparency.</Text>
      </Section>
      <Section>
        <SubTitle><FiCheckCircle color="#4ade80" /> Ethical Earning</SubTitle>
        <Text>Earn through honest work and fair practices. Avoid income from exploitative labor, corruption, or illegal activities.</Text>
      </Section>
      <Section>
        <SubTitle><FiTrendingUp color="#7f5fff" /> Socially Responsible Investing</SubTitle>
        <Text>Invest in companies with strong ESG (Environmental, Social, Governance) practices. Avoid businesses harming the environment or exploiting communities.</Text>
      </Section>
      <Section>
        <SubTitle><FiXCircle color="#ef4444" /> Avoid Unethical Industries</SubTitle>
        <Text>Divest from sectors like tobacco, weapons, or exploitative fast fashion. Support sustainable and fair-trade alternatives.</Text>
      </Section>
      <Section>
        <SubTitle><FiCheckCircle color="#4ade80" /> Financial Literacy</SubTitle>
        <Text>Educate yourself about budgeting, saving, and investing. In India, explore SEBI-approved resources; globally, use certified financial education programs.</Text>
      </Section>
    </Container>
  </Layout>
);

export default EthicalFinanceGuide;