import styled from 'styled-components'

export const ReadMoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 10px;
  font-family: 'Roboto';
  padding: 20px;
  @media (min-width: 768px) {
    width: 600px;
    margin: auto;
  }
`
export const Heading = styled.h1`
  font-family: 'Roboto';
  font-size: 26px;
  color: #1e293b;
  margin: 0px;
  @media (min-width: 768px) {
    font-size: 30px;
  }
`
export const DescriptionText = styled.p`
  font-size: 16px;
  color: #334155;
  line-height: 1.5;
  margin: 0px;
  @media (min-width: 768px) {
    font-size: 18px;
  }
`
export const HooksImage = styled.img`
  width: 100%;
  max-width: 600px;
`

export const Button = styled.button`
  outline: none;
  border: none;
  border-radius: 10px;
  color: #ffffff;
  background-color: #1f81ff;
  padding: 10px;
  cursor: pointer;
`
