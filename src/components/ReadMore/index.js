import {useState} from 'react'
import {
  ReadMoreContainer,
  Heading,
  DescriptionText,
  HooksImage,
  Button,
} from './styledComponents'

const ReadMore = props => {
  const [readMore, setReadMore] = useState(false)
  const buttonText = readMore ? 'Read Less' : 'Read More'
  const {reactHooksDescription} = props
  const description = readMore
    ? reactHooksDescription
    : reactHooksDescription.slice(0, 170)
  const onChangeReadMore = () => setReadMore(prevState => !prevState)
  return (
    <ReadMoreContainer>
      <Heading>React Hooks</Heading>
      <DescriptionText>Hooks are a new addition to React</DescriptionText>
      <HooksImage
        src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
        alt="react hooks"
      />
      <DescriptionText>{description}</DescriptionText>
      <Button type="button" onClick={onChangeReadMore}>
        {buttonText}
      </Button>
    </ReadMoreContainer>
  )
}
export default ReadMore
