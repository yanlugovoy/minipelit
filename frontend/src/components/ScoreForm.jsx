import { useState } from 'react'
import styled from 'styled-components'

const Form = styled.form`
  background-color: white;
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
`

const FormTitle = styled.h2`
  margin: 0;
  color: #6d28d9;
  text-align: center;
`

const Label = styled.label`
  font-weight: bold;
  font-size: 14px;
`

const Input = styled.input`
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  width: 100%;

  &:focus {
    outline: 2px solid #8b5cf6;
  }
`

const SaveButton = styled.button`
  background-color: #7c3aed;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: #6d28d9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const ErrorMessage = styled.p`
  color: #dc2626;
  font-size: 14px;
  margin: 0;
`

const SuccessMessage = styled.p`
  background-color: #dcfce7;
  color: #15803d;
  border-radius: 8px;
  padding: 16px;
  font-weight: bold;
  text-align: center;
`

function ScoreForm({
  onSave,
  isSaving,
  isSaved,
  error
}) {
  const [playerName, setPlayerName] = useState('')
  const [nameError, setNameError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (isSaving || isSaved) return

    const name = playerName.trim()

    if (name.length === 0 || name.length > 50) {
      setNameError(
        'Please enter a name between 1 and 50 characters.'
      )
      return
    }

    setNameError('')
    onSave(name)
  }

  if (isSaved) {
    return (
      <SuccessMessage role="status">
        Score saved successfully!
      </SuccessMessage>
    )
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormTitle>Save your score</FormTitle>

      <Label htmlFor="playerName">
        Player name
      </Label>

      <Input
        id="playerName"
        type="text"
        placeholder="Enter your name"
        value={playerName}
        maxLength={50}
        disabled={isSaving}
        onChange={event => {
          setPlayerName(event.target.value)
          setNameError('')
        }}
      />

      {(nameError || error) && (
        <ErrorMessage role="alert">
          {nameError || error}
        </ErrorMessage>
      )}

      <SaveButton
        type="submit"
        disabled={isSaving}
      >
        {isSaving ? 'Saving...' : 'Save Score'}
      </SaveButton>
    </Form>
  )
}

export default ScoreForm
